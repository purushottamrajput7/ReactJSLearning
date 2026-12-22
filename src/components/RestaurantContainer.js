import React, { useEffect, useState } from "react";
import RestaurantCard, { VegRestaurantCard } from "./RestaurantCard";
import ShimmerCard from "./ShimmerCard";
const RestaurantContainer = () => {
  const [listOfRestaurant, setListOfRestaurant] = useState([]);
  const [allListOfRestaurant, setAllListOfRestaurant] = useState([]);
  const shimmerCount = 8;
  const [searchText, setSearchText] = useState("");

  const RestaurantCardVeg = VegRestaurantCard(RestaurantCard);
  console.log("listOfRestaurant", allListOfRestaurant);

  useEffect(() => {
    fetchRestaurantdata();
  }, []);

  const fetchRestaurantdata = async () => {
    try {
      const data = fetch(
        "https://www.swiggy.com/dapi/restaurants/list/v5?lat=13.0035068&lng=77.5890953&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING",
      );
      const fetchedData = await (await data).json();
      const filteredData =
        fetchedData?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle
          ?.restaurants;
      setListOfRestaurant(filteredData);
      setAllListOfRestaurant(filteredData);
    } catch (err) {
      console.log(err.message);
    }
  };
  return (
    <div className="restaurent-wrapper">
      <div className="container max-w-6xl mx-auto">
        <div className="search flex items-center mb-7.5">
          <input
            className="search-input p-2.5 border-2 rounded-md border-gray-400"
            type="text"
            id="search"
            placeholder={"Search any restaurant"}
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
              const changedRestaurant = allListOfRestaurant.filter((item) => {
                if (
                  item?.info?.name
                    .toLowerCase()
                    .includes(e.target.value.toLowerCase())
                ) {
                  return item;
                }
              });
              if (searchText) {
                setTimeout(function () {
                  setListOfRestaurant(changedRestaurant);
                }, 300);
              } else {
                setTimeout(function () {
                  setListOfRestaurant(allListOfRestaurant);
                }, 300);
              }
            }}
          />
          <button
            className="btn search-btn px-3 py-2.5 bg-green-300 border-green-300 border rounded-2xl w-25 ml-3 cursor-pointer hover:bg-red-400"
            onClick={() => {
              const searchecdList = allListOfRestaurant.filter((item) => {
                if (
                  item?.info?.name
                    .toLowerCase()
                    .includes(searchText.toLowerCase())
                ) {
                  return item;
                }
              });
              if (searchText) {
                setListOfRestaurant(searchecdList);
              } else {
                setListOfRestaurant(allListOfRestaurant);
              }
            }}
          >
            Search
          </button>
        </div>
        <h2 className="res-heading mb-7.5 text-[36px] font-bold leading-none">
          Restaurant Lists
        </h2>
        <div className="res-filter mb-7.5">
          <ul className="filter-lists flex items-center gap-4">
            <li
              className="filter-item top-rated-btn px-6 py-3 bg-amber-500 rounded-2xl font-bold text-[20px] leading-none cursor-pointer"
              onClick={() => {
                setListOfRestaurant(allListOfRestaurant);
              }}
            >
              All Restaurants
            </li>
            <li
              className="filter-item top-rated-btn px-6 py-3 bg-amber-600 rounded-2xl font-bold text-[20px] leading-none cursor-pointer"
              onClick={function () {
                const topRatedList = allListOfRestaurant.filter((item) => {
                  if (item.info.avgRating >= 4.5) {
                    return item;
                  }
                });
                setListOfRestaurant(topRatedList);
              }}
            >
              Top Rated Restaurants
            </li>
            <li
              className="filter-item top-rated-btn px-6 py-3 bg-amber-700 rounded-2xl font-bold text-[20px] leading-none cursor-pointer"
              onClick={function () {
                const leastRatedList = allListOfRestaurant.filter((item) => {
                  if (item.info.avgRating < 4.5) {
                    return item;
                  }
                });
                setListOfRestaurant(leastRatedList);
              }}
            >
              Least Rated Restaurants
            </li>
          </ul>
        </div>
        <div className="res-lists flex flex-wrap justify-normal gap-4.5">
          {allListOfRestaurant.length === 0
            ? Array.from({ length: shimmerCount }).map((_, index) => (
                <ShimmerCard key={index} />
              ))
            : listOfRestaurant.map((resItem) => {
                return resItem.info.veg ? (
                  <RestaurantCardVeg resData={resItem} key={resItem.info.id} />
                ) : (
                  <div
                    key={resItem.info.id}
                    className="lg:w-[calc(33.333%-12px)] sm:w-[calc(50%-12px)] w-full relative"
                  >
                    <RestaurantCard resData={resItem} />
                  </div>
                );
              })}
        </div>
      </div>
    </div>
  );
};
export default RestaurantContainer;
