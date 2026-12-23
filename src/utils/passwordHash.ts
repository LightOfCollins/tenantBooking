import bcrypt from "bcryptjs";

const hashPassword = async (plainPassword: string): Promise<string> => {
  const saltRound = 10;
  const hashedPassword = await bcrypt.hash(plainPassword, saltRound);
  return hashedPassword;
};

const verifyPassword = async (
  password: string,
  storedHash: string,
): Promise<boolean> => {
  const isMatched = await bcrypt.compare(password, storedHash);
  return isMatched;
};

export default { hashPassword, verifyPassword };
