export async function getuserss(){
    try{
        const a = await fetch("https://jsonplaceholder.typicode.com/users",{method:"GET"} )
        if(!a.ok)
        {
            throw new error("Failed to retireve data")
        }
        const b = await a.json();
        console.table(b);
    }
    catch(error){
        console.error(Error);
    }
}
getuserss();

export async function postuser()
{
    try{
        const a= await fetch("https://jsonplaceholder.typicode.com/users",
            {
                method:"POST",
                headers:{
                    "Content-type": "application/json"
                },
                body: JSON.stringify({
                    name: "Charlie",
                    email:"halamadrid@gmail.com",
                    company:"Ladera technology"
                })
            
            }
        );
        if(!a.ok){
            throw new error("Unable tpo create");
        }
        const b=await a.json();
        console.log(b)
    }
    catch(error){
        console.error(error)
    }
}