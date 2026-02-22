router.post("/register", (req, res) => {
    console.log("REQ.BODY:", req.body); // check in server console
    const { name, email, password } = req.body;
    res.json({ name, email, password });
});