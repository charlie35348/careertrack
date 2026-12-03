export async function getusers(){
    try{
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if(!response.ok){
            throw new Error("API request failed");
        }
        const users = await response.json();
        console.table(users);
    }
    catch(error){
        console.error(error);
    }
}