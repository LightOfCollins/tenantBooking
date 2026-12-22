import bcyrpt from "bcrypt";
import { verify } from "node:crypto";

const hashPassword = async (plainPassword) => {
  const saltRound = 10;
  const hashedPassword = await bcrypt.hash(plainPassword, saltRound);
  return hashedPassword;
};

const verifyPassword = async (password, storedHash) => {
  const isMatched = await bcrypt.compare(password, storedHash);
  return isMatched;
};

export default { hashPassword, verifyPassword };
