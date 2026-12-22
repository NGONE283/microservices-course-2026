import GATEWAY_URL from "./api";

async function getHealth(serviceName) {
  const url = `${GATEWAY_URL}/gtway/${serviceName}/api/health`;
  try {
    const response = await fetch(url, { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error(serviceName, error);
    return { name: serviceName, status: "UNAVAILABLE", version: "N/A" };
  }
}

export const getStudentHealth = () => getHealth("ms-student");
export const getCourseHealth = () => getHealth("ms-course");