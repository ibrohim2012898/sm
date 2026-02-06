
function App() {
  return (
    <div>
      <div className="bg-gradient-to-b from-black to-red-900 h-[700px] w-[1800px] flex">
       
        <div>
         
          <ul className="flex gap-26 pt-9 text-center ml-10">
           
            <li className="text-white hover:text-[#B50000] cursor-pointer font-inter size-32   font-['Inter']   transition-all duration-500 ease-in-out font-light text-[32px] leading-[100%] tracking-[-0.05em] text-center uppercase">
             
              home
            </li>
            <li className="text-white hover:text-[#B50000] cursor-pointer font-inter size-32   font-['Inter']   transition-all duration-500 ease-in-out font-light text-[32px] leading-[100%] tracking-[-0.05em] text-center uppercase">
             
              game
            </li>
            <li className="text-white hover:text-[#B50000] cursor-pointer font-inter size-32   font-['Inter']   transition-all duration-500 ease-in-out font-light text-[32px] leading-[100%] tracking-[-0.05em] text-center uppercase">
             
              COmics
            </li>
            <li className="text-white hover:text-[#B50000] cursor-pointer font-inter size-32   font-['Inter']   transition-all duration-500 ease-in-out font-light text-[32px] leading-[100%] tracking-[-0.05em] text-center uppercase">
             
              superhiro
            </li>
            <li className="text-white hover:text-[#B50000] cursor-pointer font-inter size-32   font-['Inter']   transition-all duration-500 ease-in-out font-light text-[32px] leading-[100%] tracking-[-0.05em] text-center uppercase">
             
              About us
            </li>
          </ul>
          <h1 className="ml-10 font-inter font-black text-[180px] leading-[100%] tracking-[-0.05em]  text-[#828282]">
           
            MARVEL
          </h1>
          <h1 className="mr-110 font-inter font-black text-[96px] leading-[100%] tracking-[-0.05em] text-center uppercase  text-[#6E0E0E]">
           
            Spyderman
          </h1>
          <p className="mt-15 ml-[-150px] text-white font-inter font-light text-[20px] leading-[100%] tracking-[-0.05em] w-[600px] h-[144px] absolute top-[395px] left-[213px] opacity-100 rotate-0">
           
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book. It has survived not
            only five centuries, but also the leap into electronic typesetting,
            remaining essentially unchanged
          </p>
          <div className="mt-35 ml-15">
           
            <div className="flex items-center gap-6">
             
              <span className=" uppercase text-white tracking-[0.3em] text-sm border border-[#7a0000] px-4 py-1 ">
               
                Comics
              </span>
              <span className=" uppercase text-white tracking-[0.3em] text-sm bg-[#cb0000] px-4 py-1 ">
               
                More
              </span>
            </div>
            <div className="mt-4 flex justify-start pl-6">
             
              <div className=" w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[18px] border-t-white "></div>
            </div>
          </div>
        </div>
        <img className="ml-[-450px]" src="/img/s .png" alt="" />
      </div>
    </div>
  );
}

export default App;
