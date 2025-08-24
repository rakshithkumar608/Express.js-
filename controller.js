

// export const usernameController = (req,res)=>{
//           const username=req.params.username;
//           res.send(`Hello, ${username}!`);
//         }


// export const searchController = (req,res)=>{
//           const keyword=req.query.keyword;
//           res.send(`Search Results for: ${keyword}`)
//         }       


export const userLogin = (req, res) => {
  res.send("This is user login route")
}

export const userSignup = (req, res) => {
  res.send("This is user Signup route")
}