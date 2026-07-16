const jwt = require("jsonwebtoken");

exports.authenticateToken = async (req, res, next) => {
  const authHeader = req.headers["authorization"];

  if (!authHeader) {

    return res.status(401).json({ message: "no headers were found" });

  } else {
    const [ barer, authToken ] = authHeader.split(" ");

    try {
      const decoded = jwt.verify(authToken, process.env.SECRET_KEY);
      req.user = decoded;
      next();
    } catch (err) {
      return res.status(403).json({ message: err.message });
    }

  }
};

