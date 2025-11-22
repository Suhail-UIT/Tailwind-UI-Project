import React from "react";
import LeftContant from "./LeftContant";
import RightContant from "./RightContant";
const PageOneContant = (props) => {
  return (
    <div className="pb-16 pt-10  flex  gap-10 h-161 w-full pl-10 ">
      <LeftContant ></LeftContant>
      <RightContant user={props.user}></RightContant>
    </div>
  );
};

export default PageOneContant;
