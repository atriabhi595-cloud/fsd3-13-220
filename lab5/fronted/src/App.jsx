const Hello =()=>{
  return <h2>Welcome to react19</h2>
};
function Book(){
  return(
    <>
    <h1 className="text-blue-900 font-bold text-3xl">Let's react</h1>
    <h2>Price : 799</h2>
    <h2>Rating : 4.5</h2>
    </>
  );  
}
// export default function App() {
//   return(
//   <>
//   <h1 className='text-4xl font-bold bg-blue-500 text-white p-4 text-center'>
//     Hello React 😃</h1>
//     <Hello/>
//     <Hello/>
//     <Hello/>
//     <Hello/>
//     <Hello/>
//     <Hello/>
//     <Hello/>
//     <Hello/>
//     <Hello/>
//     <Book/>
//     </>
//     );
// };
function You(prop){
  // <></> ----> fragment
  return (
    <div>
    <h1>{prop.name}</h1>
    <h2>{prop.email}</h2>
    <h2>{prop.age}</h2>
</div>
  );
}
function Frnd(props){
  // <></> ----> fragment
  return (
    <div>
    <h1>{props.name}</h1>
    <h2>{props.email}</h2>
    <h2>{props.age}</h2>
</div>
  );
}     

export default function App(){
  const myself={
    name:"riya",
    email:"riya@gmail.com"
  }
  return(
  <>
  <You {...myself}/>;
  <h2>My Friends</h2>
  <Frnd name="Ram" email ="ram@gmail.com" age="19"/>;
  <Frnd name="Riya" email ="riya@gmail.com" age="24"/>;
  </>
)}