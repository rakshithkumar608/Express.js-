// export const usernameServer =  (req, res) => {
//   const username = req.params.username;
//   res.send(`Hey This is your user ${username}`);
// }

// export const userSearch = (req,res) =>{
//   const keyword = req.query.keyword;
//   res.send(`Search results for: ${keyword}`);
// }


export const userLogin = (req, res) => {
  res.send(`Hey This is your user login`)
}

export const userLogout = (req, res) =>{
  res.send(`Hey This is your user logout`)
}