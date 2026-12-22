const GATEWAY = import.meta.env.VITE_API_GATEWAY_URL || "http://localhost:8787/gtway";

export async function checkStudents(serviceName,endPoint) {
  const response = await fetch(`${GATEWAY}/${serviceName}/api/${endPoint}`);
  
  if (!response.ok) {
    throw new Error(`Erreur ${response.status}`);
  } 
  return response.json();
}


export function getStudents(){
    return checkStudents("ms-student","students");
}
