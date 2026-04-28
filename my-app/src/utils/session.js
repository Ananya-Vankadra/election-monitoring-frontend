export const SESSION_TIMEOUT = 5* 60 * 1000; 

export const isSessionExpired = () => {
  const loginTime = localStorage.getItem("loginTime");

  if (!loginTime) return true;

  return Date.now() - loginTime > SESSION_TIMEOUT;
};