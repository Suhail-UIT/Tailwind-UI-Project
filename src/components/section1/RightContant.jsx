import React from "react";
import RightCard from "./RightCard";
const RightContant = (props) => {
  return (
    <div id="right" className="rounded-4xl w-2/3  flex flex-nowrap gap-5 overflow-x-auto">
      {props.user.map(function(elem, idx){
        return <RightCard key={idx} id={idx}  color={elem.color} img={elem.img} tag={elem.tag}/>

      })}
     
    </div>
  );
};

export default RightContant;
