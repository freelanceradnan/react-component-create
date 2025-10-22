import Process from './Components/NewComponents'
function Form(){
 return(
   <>
   <Process
   name="adnan"
   age="20"
   interests={['Php','laravel','Mern']}
   hobbies={['cricket','basketball','hockey']}
   passions={['Gym','Play','Traveling']}
   mobile={+8801305140844}
   />
   <Process
   name="Rahul"
   age="25"
   interests={['Java','C++','C']}
   hobbies={['Football','Batminton','Carumboat']}
   passions={['Fishing','Driving','Singing']}
   />
   </>
 )
}
export default Form