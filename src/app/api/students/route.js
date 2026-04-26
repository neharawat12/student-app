import dbConnect from '../../lib/dbConnect';
import Student from '../../models/student';

// ✅ GET (Read)
export async function GET() {
  try {
    await dbConnect();
    return Response.json({ msg: "DB Connected ✅" });
  } catch (err) {
    console.log(err);
    return Response.json({ error: err.message }, { status: 500 });
  }
}

// ✅ POST (Create)
export async function POST(req) {
  await dbConnect();

  try {
    const body = await req.json();
    const data = await Student.create(body);

    return Response.json(data, { status: 201 });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

// ✅ PUT (Update)
export async function PUT(req) {
  await dbConnect();

  try {
    const { id, updateData } = await req.json();

    const data = await Student.findByIdAndUpdate(
      id,
      updateData,
      { new: true }
    );

    return Response.json(data);
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}

// ✅ DELETE
export async function DELETE(req) {
  await dbConnect();

  try {
    const { id } = await req.json();

    await Student.findByIdAndDelete(id);

    return Response.json({ message: "Deleted" });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
}