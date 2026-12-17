import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import jwt from "jsonwebtoken"
export const Userregister = async ( req, res)=> {
    try {
        const { username , email , password , address , role } = req.body;

        if(!username || !email || !password || !address ){
            return res.status(400).json({
                sucess: false,
                message:"All filed are required"
            })
        }

        const existingUser = await User.findOne({
    $or: [
        { username },
        { email }
    ]
    });

    if(existingUser){
        if(existingUser.username === username){
            return res.status(409).json({
                sucess: false,
                message:"username is already exists"
            })
        }
        if(existingUser.email === email){
            return res.status(409).json({
                sucess: false,
                message:"email is already exists"
            })
        }
    }

    //password length
    if(password.length <= 7){
        return res.status(400).json({
            message:"password should be gether than 7"
        })
    }


    // Password Hash
        const hashedPassword = await bcrypt.hash(password, 12);



              const user = await User.create({
                username,
                email,
                password: hashedPassword,
                address,
                role
            });

        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            user:{
                username: user.username,
                email:user.email,
                address:user.address,
                password:hashedPassword
            }
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const UserLogin = async ( req , res) => {
    try {
        const { username, email ,password } = req.body;

    //checked all filed are ruqured
        if((!username && !email) || !password){
            return res.status(401).json({
                sucess: false,
                message:"all fied are requred"
            })
        }

        // 2. Find user
        const user = await User.findOne({
            $or: [
                ...(email ? [{ email }] : []),
                ...(username ? [{ username }] : [])
            ]
        });

        if(!user){
            return res.status(402).json({
                sucess:false,
                message:"user not found"
            })
        }

        //3. password compare 
        const ispasswordcorrect = await bcrypt.compare(password , user.password)

        if(!ispasswordcorrect){
            return res.status(401).json({
                sucess:false,
                message:"invalid password"
            })
        }
        //generated token
        const token = jwt.sign(
            {id: user._id},
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        )

        //set cookie
        res.cookie("token" , token, {
            httpOnly:true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge: 24 * 60 * 60 * 1000
        })

        return res.status(200).json({
            success: true,
            message: "Login successful",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            },
            token
        });




} catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

export const GetProfile = async (req, res) => {
    try {
        const { id } = req.user;

        const data = await User.findById(id).select("-password");

        if (!data) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            user: data
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};