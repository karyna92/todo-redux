const { verifyAccessToken } = require("../services/createUserToken");

module.exports.checkToken = async (req, res, next) => {
  try {
    const {
      headers: { authorization },
    } = req;

    if (!authorization) {
      return res.status(401).send({ message: "No token provided" });
    }
    const [, token] = authorization.split(" ");

    const payload = await verifyAccessToken(token);
    console.log(payload)

     req.user = { id: payload.userId };

    next();
  } catch (error) {
    next(error);
  }
};
