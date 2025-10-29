let students = [
  { id: 1, name: "Lionel", age: 20, major: "Computer Science" },
  { id: 2, name: "John", age: 21, major: "Information System" },
];

export async function GET() {
  return Response.json(students);
}

export async function POST(req) {
  const body = await req.json();
  const newStudent = { id: Date.now(), ...body };
  students.push(newStudent);
  return Response.json(newStudent);
}

export async function PUT(req) {
  const body = await req.json();
  students = students.map((s) => (s.id === body.id ? body : s));
  return Response.json({ success: true });
}

export async function DELETE(req) {
  const { id } = await req.json();
  students = students.filter((s) => s.id !== id);
  return Response.json({ success: true });
}
