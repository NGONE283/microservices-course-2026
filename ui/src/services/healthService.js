const GATEWAY = import.meta.env.VITE_API_GATEWAY_URL;

console.log('Gateway URL:', GATEWAY);


async function checkHealth(serviceName) {
const url = 
      `${GATEWAY}/${serviceName}/api/health` ;

  try {
    console.log('Request' ,url )
    const response = await fetch(url
    );

     console.log('Response',response.url);
     console.log('HTTP Status', response.status);
       if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const  data = await response.json();
console.log(serviceName, data);
return data ; 
  } catch (err) {
    console.error(serviceName, error);
   return {
    name : serviceName,
    status :"N/A",
    version: "N/A"
   };
  }
}

export function getStudentHealth(){
    return checkHealth("ms-student")
}

export function getCourseHealth(){
    return checkHealth("ms-course")
}