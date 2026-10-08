import { hash, compare } from 'bcrypt';
import { IUser } from '../../types';
import { Request, Response } from 'express';
import { Newuser, users } from '../../db/schema';
import { db } from '../../db';
import { eq } from 'drizzle-orm';
import jwt from 'jsonwebtoken';
import { generateResetToken } from '../../RestToken';
import { EmailTemplate } from '../../templates/email-template';
import { Resend } from 'resend';

const resendApi = process.env.RESEND_API_KEY!;
const resend = new Resend(resendApi);
const JWT = process.env.JWT_SECERT!;

interface IChangePassword {
  // currentPassword: string;
  newPassword: string;
}
// Registe api logic
export const Register = async (req: Request<{}, {}, IUser>, res: Response) => {
  try {
    const { fullname, email, password } = req.body;

    // first check
    if (!fullname || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'All field are required',
      });
    }
    // second check user if  present alraedy in db
    const [existing_user] = await db
      .select()
      .from(users)
      .where(eq(users.email, email));
    if (existing_user) {
      return res.status(409).json({
        success: false,
        message: 'Email already register',
      });
    }
    // passwordhased
    const hashsedPassword = await hash(password, 10);
    // array with destructuring of object
    const new_user: Newuser = {
      fullname: fullname,
      email: email,
      password: hashsedPassword,
    };
    // Insert into users table data
    const [user] = await db.insert(users).values(new_user).returning({
      id: users.id,
      fullName: users.fullname,
      email: users.email,
    });
    return res.status(201).json({
      success: true,
      message: 'User register successfully',
      user,
    });
  } catch (error) {
    console.log('Error', error);
    return res.status(500).json({
      success: false,
      message: 'Registration failed',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

// Login api logic
export const Login = async (
  req: Request<{}, {}, Pick<IUser, 'email' | 'password'>>,
  res: Response
) => {
  try {
    const { email, password } = req.body;
    // first check
    if (!email || !password) {
      return res.status(409).json({
        succes: false,
        message: 'All field are requuired',
      });
    }
    // second check if user is  presnet in db or not
    const [user_presnet] = await db
      .select()
      .from(users)
      .where(eq(users.email, email));
    if (!user_presnet) {
      return res.status(409).json({
        success: false,
        message: 'Email is not register ',
      });
    }
    // third check password is match or not
    const IsMatchPassword = compare(password, user_presnet.password);

    if (!IsMatchPassword) {
      return res.status(401).json({
        succes: false,
        message: 'Invalid email orr password',
      });
    }
    const token = jwt.sign({ id: user_presnet.id }, JWT, { expiresIn: '1d' });
    return res.status(200).json({
      success: true,
      message: 'Login succesfull',
      token: token,
      user_presnet: {
        id: user_presnet.id,
        fullName: user_presnet.fullname,
        email: user_presnet.email,
      },
    });
  } catch (error) {
    console.log('Error login', error);
    return res.status(500).json({
      success: false,
      message: 'Login failed',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};
// RestOtpSend
export const Rest_Otp = async (
  req: Request<{}, {}, Pick<IUser, 'email'>>,
  res: Response
) => {
  try {
    // first check for the email is  persent in db .
    const { email } = req.body;
    if (!email) {
      return res.status(409).json({
        sucess: false,
        message: 'All field are requuired',
      });
    }
    // checck the email in db now
    const [user_present] = await db
      .select()
      .from(users)
      .where(eq(users.email, email));
    if (!user_present) {
      return res.status(409).json({
        success: false,
        message: 'Email is not register ',
      });
    }
    //Saving Token in db with expiry in db
    const resetToken = generateResetToken();
    const resetTokenExpire = new Date(Date.now() + 10 * 60 * 1000);
    // update in db
    await db
      .update(users)
      .set({
        resetToken: resetToken,
        resetTokenExpire: resetTokenExpire,
      })
      .where(eq(users.id, user_present.id));
    // send email to user
    await resend.emails.send({
      from: 'Ommnify <noreply@healvora.uzwal.me>',
      to: email,
      subject: 'Password Reset OTP',
      html: EmailTemplate(resetToken),
    });
  } catch (error) {
    console.log('Fail to send restToken', error);
    return res.status(500).json({
      success: false,
      message: 'Login failed',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};
// change a password
export const PasswordChange = async (
  req: Request<{}, {}, IChangePassword>,
  res: Response
) => {
  try {
    const { newPassword } = req.body;

    const userId = res.locals.user?.id;
    if (!newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Both passwords are required',
      });
    }
    //
    const [user] = await db
      .select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }
    // hashe user new  password
    const hashedPassword = await hash(newPassword, 10);
    //save in db with new password
    await db
      .update(users)
      .set({
        password: hashedPassword,
      })
      .where(eq(users.id, userId));
    return res.status(200).json({
      success: true,
      message: 'Password changed successfully',
    });
  } catch (error) {
    console.error('Password change error:', error);

    return res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};
