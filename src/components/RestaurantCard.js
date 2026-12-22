import React from "react";
import { STARICON } from "../../constants/localization";
import { Link } from "react-router";

const RestaurantCard = (props) => {
  const { cloudinaryImageId, name, avgRating, sla, cuisines, areaName } =
    props?.resData?.info;
  const IMGDOMAIN =
    "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/";

  return (
    <div className="res-card lg:w-[calc(33.333%-12px)] sm:w-[calc(50%-12px)] w-full bg-gray-200 rounded-xl p-3.75 overflow-hidden">
      <Link to={"/restaurant/" + props?.resData?.info?.id}>
        <div className="res-img-wrap">
          <div className="res-image relative pb-[66.66%]">
            <img
              src={`${IMGDOMAIN}${cloudinaryImageId}`}
              alt="restaurant"
              className=" absolute w-full h-full top-0 left-0 object-cover overflow-hidden rounded-xl bg-amber-50"
            />
          </div>
        </div>
        <div className="res-content pt-5">
          <h3 className="text-[20px] font-bold text-black mb-3">{name}</h3>
          <div className="star flex items-center text-[16px] mb-2.5 text-green-800">
            {STARICON}
            <span className="rating ml-1.5">{avgRating} • </span>
            <span className="time">{sla?.slaString}</span>
          </div>
          <div className="cusins text-[16px] mb-2.5">{cuisines.join(", ")}</div>
          <address className="text-[16px] mb-2.5 text-black">
            {areaName}
          </address>
        </div>
      </Link>
    </div>
  );
};
export default RestaurantCard;
