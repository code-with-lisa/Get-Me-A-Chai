

// import NextAuth from "next-auth"
// import GoogleProvider from "next-auth/providers/google"
// import GitHubProvider from "next-auth/providers/github"
// import connectDb from "@/db/connectDb"
// import User from "@/models/User"

// const handler = NextAuth({
//   providers: [
//     GoogleProvider({
//       clientId: process.env.GOOGLE_ID,
//       clientSecret: process.env.GOOGLE_SECRET,
//     }),
//     GitHubProvider({
//       clientId: process.env.GITHUB_ID,
//       clientSecret: process.env.GITHUB_SECRET,
//     }),
//     LinkedInProvider({
//       clientId: process.env.LINKEDIN_ID,
//       clientSecret: process.env.LINKEDIN_SECRET,
//       authorization: {
//         params: {
//           scope: "openid profile email",
//         },
//       },
//       issuer: "https://www.linkedin.com",
//       jwks_endpoint: "https://www.linkedin.com/oauth/openid/jwks",
//       async profile(profile) {
//         return {
//           id: profile.sub,
//           name: profile.name,
//           email: profile.email,
//           image: profile.picture,
//         }
//       },
//     }),
//   ],

//   pages: {
//     signIn: "/login",
//   },

//   callbacks: {
//     async signIn({ user }) {
//       try {
//         await connectDb()
//         if (!user.email) return false

//         let existingUser = await User.findOne({ email: user.email })
//         if (!existingUser) {
//           let baseUsername = user.email
//             .split("@")[0]
//             .replace(/[^a-zA-Z0-9]/g, "")
//             .toLowerCase()
//           let username = baseUsername
//           let count = 1
//           while (await User.findOne({ username })) {
//             username = `${baseUsername}${count++}`
//           }
//           await User.create({
//             email: user.email,
//             name: user.name || username,
//             username,
//             profilepic: user.image || "",
//             coverpic: "",
//           })
//           console.log("New user created:", username)
//         }
//         return true
//       } catch (err) {
//         console.error("SignIn error:", err)
//         return false
//       }
//     },

//     async session({ session }) {
//       try {
//         await connectDb()
//         const dbUser = await User.findOne({ email: session?.user?.email })
//         if (dbUser) {
//           session.user.name = dbUser.username
//           session.user.username = dbUser.username
//           session.user.profilepic = dbUser.profilepic
//         }
//         return session
//       } catch (err) {
//         console.error("Session error:", err)
//         return session
//       }
//     },
//   },
// })

// export { handler as GET, handler as POST }

import NextAuth from "next-auth"
import GoogleProvider from "next-auth/providers/google"
import GitHubProvider from "next-auth/providers/github"
import connectDb from "@/db/connectDb"
import User from "@/models/User"

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_SECRET,
    }),
    GitHubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],

  pages: {
    signIn: "/login",
  },

  callbacks: {
    async signIn({ user }) {
      try {
        await connectDb()
        if (!user.email) return false
        let existingUser = await User.findOne({ email: user.email })
        if (!existingUser) {
          let baseUsername = user.email
            .split("@")[0]
            .replace(/[^a-zA-Z0-9]/g, "")
            .toLowerCase()
          let username = baseUsername
          let count = 1
          while (await User.findOne({ username })) {
            username = `${baseUsername}${count++}`
          }
          await User.create({
            email: user.email,
            name: user.name || username,
            username,
            profilepic: user.image || "",
            coverpic: "",
          })
        }
        return true
      } catch (err) {
        console.error("SignIn error:", err)
        return false
      }
    },

    async session({ session }) {
      try {
        await connectDb()
        const dbUser = await User.findOne({ email: session?.user?.email })
        if (dbUser) {
          session.user.name = dbUser.username
          session.user.username = dbUser.username
          session.user.profilepic = dbUser.profilepic
        }
        return session
      } catch (err) {
        console.error("Session error:", err)
        return session
      }
    },
  },
})

export { handler as GET, handler as POST }