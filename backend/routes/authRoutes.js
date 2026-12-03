router.get("/getusers", 
    authmiddleware,
    authorizedrole("admin"),
    getusers
)