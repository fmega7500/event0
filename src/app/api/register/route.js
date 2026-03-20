import DBconnect from "@/lib/db";
import User from "@/lib/models/user";
import { passwordHash } from "@/components/utils";


export async function POST(request) {
    const { email, password } = await request.json();

    await DBconnect();

    //already in DB
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return Response.json({ error: 'Email is already in use' }, { status: 500 })
    }

    //hash password
    const hashedPassword = await passwordHash(password);
    const newUser = new User({ email, password: hashedPassword });

    try {
        await newUser.save();
        return Response.json({ user: newUser }, { status: 200 })

    } catch (error) {
        return Response.json({ error: 'something went wrong' }, { status: 500 })
    }

}