let url = "https://jsonplaceholder.typicode.com/posts";
//fetch api
const getwithfetch = async () => {
  const res = await fetch(url);
  if (!res.ok) {
    console.error("Error fetching data:");
    return;
  }
  //convert to json maually
  const response = await res.json();
  console.log(response);
};
getwithfetch();
