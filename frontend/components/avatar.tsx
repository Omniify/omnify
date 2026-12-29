"use client";
import Image from "next/image";
import { initials, type Contact } from "@/lib/chat";

export function Avatar({
  person,
  className = "ws-avatar",
}: {
  person: Contact;
  className?: string;
}) {
  return (
    <span
      className={className}
      aria-hidden="true"
      style={{
        overflow: "hidden",
        background: ["#c9ede2", "#e4defe", "#fbe4c7", "#d3e7fa"][person.id % 4],
        color: "#244d46",
      }}
    >
      {person.photo ? (
        <Image
          alt=""
          src={person.photo}
          width={160}
          height={160}
          unoptimized
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : (
        initials(person.name)
      )}
    </span>
  );
}
