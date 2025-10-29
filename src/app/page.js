"use client";
import { Button, Card } from "antd";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#fafafa",
      }}
    >
      <Card
        style={{
          width: 400,
          textAlign: "center",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          borderRadius: "10px",
        }}
      >
        <h1>🎓 Assignment 25</h1>
        <p>CRUD Student Management with Next.js + Ant Design</p>
        <Button type="primary" size="large" onClick={() => router.push("/students/crud")}>
          Go to CRUD Page
        </Button>
      </Card>
    </div>
  );
}
