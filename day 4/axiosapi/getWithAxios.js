import axios from "axios";
let url = "https://jsonplaceholder.typicode.com/posts";
// axios api
const getWithAxios = async () => {
    try {
        const response = await axios.get(url);
    console.log(response.data);
console.log(response.status);
    } catch (err){
        console.log('Error : ${err.message}- ${err.response.status}')
      }
         
};
getWithAxios();