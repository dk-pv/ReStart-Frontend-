// import { useEffect, useState } from "react";
// let colors = ["bg-black", "bg-red-600", "bg-yellow-600"];

// const TaskColorChange = () => {
//   const [colorIndex, setColorIndex] = useState(0);

//   useEffect(() => {
//     const intervel = setInterval(() => {
//       setColorIndex((previousIndex) => (previousIndex + 1) % colors.length);
//     }, 3000);

//     return () => clearInterval(intervel);
//   }, []);

//   return (
//     <div
//       className={`h-[500px] w-[500px] flex justify-center ${colors[colorIndex]}`}
//     ></div>
//   );
// };

// export default TaskColorChange;







// import { useEffect, useState } from "react";
// let colors = ["bg-black", "bg-red-500", "bg-yellow-500", "bg-blue-500", "bg-green-500"];
// const TaskColorChange = () => {
//   const [colorIndex, setColorIndex] = useState(0);

//   useEffect(() => {
//     const intervel = setInterval(() => {
//       setColorIndex((previousIndex) => {
//         if (previousIndex < colors.length - 1) {
//           return previousIndex + 1;
//         } else {
//           clearInterval(intervel);
//           return previousIndex;
//         }
//       });
//     }, 2000);

//     return () => clearInterval(intervel);
//   }, []);
//   return (
//     <div
//       className={`w-[300px] h-[300px] flex items-center justify-center transition-colors duration-500 text-white ${colors[colorIndex]}`}
//     >
//       Colors change one time
//     </div>
//   );
// };

// export default TaskColorChange;






// import { useEffect, useState } from "react"
// const TaskColorChange = () => {
//     const [colorIndex , setColorIndex] = useState(0)
//     const colors = ["bg-black" , "bg-red-800" , "bg-blue-800" , "bg-green-800" , "bg-yellow-800" , "bg-orange-800" , "bg-gray-700"]

//     useEffect(() =>{
//         const intervel = setInterval(() => {
//             setColorIndex((previousIndex) =>{
//                 if(previousIndex < colors.length -1){
//                     return previousIndex + 1
//                 }else{
//                     return clearInterval(intervel)
//                 }
//             })
//         }, 2000);

//         return () => clearInterval(intervel)
//     },[])
//   return (
//     <div className={`w-[250px] h-[250px] ${colors[colorIndex]}`}>
      
//     </div>
//   )
// }

// export default TaskColorChange



