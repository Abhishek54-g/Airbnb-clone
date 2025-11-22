import React from "react";
import { useState } from "react";
import { FaFacebook, FaInstagram, FaRupeeSign } from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { FiGlobe } from "react-icons/fi";

function Footer() {
    const [openList, setOpenList] = useState("Popular")

    const categories = {
        "Popular": [{ city: "Portland", desc: "Home Rantal" }, { city: "Mount pocono", desc: "Flat Rantal" },
        { city: "Honolulu", desc: "Holiday Rantal" }, { city: "San Diago", desc: "Cottage Rantal" }, { city: "Dubai", desc: "Villa Rental" }, { city: "Athens", desc: "Home Rantal" }, { city: "Madrid", desc: "Villa Rantal" }, { city: "Delhi", desc: "Flat Rantal" }, { city: "Delhi", desc: "Flat Rantal" }, { city: "Delhi", desc: "Flat Rantal" }, { city: "Delhi", desc: "Flat Rantal" }, { city: "Delhi", desc: "Flat Rantal" },],
        "Art & Culture": [{ city: "Gozo", desc: "Apartment rentals" }, { city: "Schweitzer Mountain Resort", desc: "Holiday rentals" },
        { city: "Sugarbush Resort", desc: "Cabin Rantals" }, { city: "Locas Oil Stadium", desc: "Holiday Rantal" }, { city: "Beach Mountain Ski Resort", desc: "Flat Rental" }, { city: "Santa Teresa", desc: "House Rantal" }, { city: "Gill Trawangan", desc: "Villa Rantal" }, { city: "North Cascades National Paciffic", desc: "Cabin Rentals" }, { city: "Lake Como", desc: "Villa Rantal" }, { city: "Mohican State Park", desc: "Cabin Rantal" }, { city: "Amalfi Coast", desc: "Apartment Rantal" }, { city: "Haeundae Beach", desc: "Apartment Rantal" }, { city: "Las Croabas", desc: "Flat Rantal" }, { city: "Michigan Stadium", desc: "Holiday Rantal" }, { city: "Cuyahoga Valley", desc: "House Rantal" }],
        "Mountain": [{ city: "Portland", desc: "Home Rantal" }, { city: "Mount pocono", desc: "Flat Rantal" },
        { city: "Honolulu", desc: "Holiday Rantal" }, { city: "San Diago", desc: "Cottage Rantal" }, { city: "Dubai", desc: "Villa Rental" }, { city: "Athens", desc: "Home Rantal" }, { city: "Madrid", desc: "Villa Rantal" },],
        "Beach": [{ city: "Flamenco Beach", desc: "Monthly Rantal" }, { city: "Liquillo", desc: "Monthly Rantal" },
        { city: "Sarasota Beach", desc: "Holiday Rantal" }, { city: "Galveston Island", desc: "Cottage Rantal" }, { city: "Fort Lauderdale Beach", desc: "Villa Rental" }, { city: "Hana", desc: "Home Rantal" }, { city: "Galveston", desc: "Apartment Rantal" }, { city: "Porto da Barra Beach", desc: "Apartment Rantal" }, { city: "Kata Beach", desc: "Villa Rantal" }, { city: "Hanalei Bay", desc: "Flat Rantal" }, { city: "Caye Caulker", desc: "Holiday Rantal" }],
        "Camping": [{ city: "Portland", desc: "Home Rantal" }, { city: "Mount pocono", desc: "Flat Rantal" },
        { city: "Honolulu", desc: "Holiday Rantal" }, { city: "San Diago", desc: "Cottage Rantal" }, { city: "Dubai", desc: "Villa Rental" }, { city: "Athens", desc: "Home Rantal" }, { city: "Madrid", desc: "Villa Rantal" },],
        "Outdoors": [{ city: "Portland", desc: "Home Rantal" }, { city: "Mount pocono", desc: "Flat Rantal" },
        { city: "Honolulu", desc: "Holiday Rantal" }, { city: "San Diago", desc: "Cottage Rantal" }, { city: "Dubai", desc: "Villa Rental" }, { city: "Athens", desc: "Home Rantal" }, { city: "Madrid", desc: "Villa Rantal" },],
        "Things to do": [{ city: "Portland", desc: "Home Rantal" }, { city: "Mount pocono", desc: "Flat Rantal" },
        { city: "Honolulu", desc: "Holiday Rantal" }, { city: "San Diago", desc: "Cottage Rantal" }, { city: "Dubai", desc: "Villa Rental" }, { city: "Athens", desc: "Home Rantal" }, { city: "Madrid", desc: "Villa Rantal" },],
    }


    const toggleList = (name) => {
        setOpenList(name)
    }
    return (
        <div className="w-full flex flex-col">
            {/* Additional Info Bar */}
            <div className="w-full bg-gray-100 mt-10">
                <h1 className="text-2xl pl-2 pt-8">Inspiration for future gateways</h1>

                <div className="m-2 mt-6 flex gap-8 overflow-x-auto whitespace-nowrap sm:overflow-visible">
                    {Object.keys(categories).map((item) => (
                        <button key={item}
                            onClick={() => toggleList(item)}
                            className={`py-4 text-xl font-semibold border-b-2 transition-all ${openList === item ? "border-black text-black" : "border-transparent text-gray-700"}`}
                        >
                            {item}
                        </button>
                    ))}

                </div>
                {/* Content Section */}
                <div className="w-full bg-gray-100 p-5">
                    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 sm:grid-rows gap-5">
                        {categories[openList].map((cityObj, i) => (
                            <li key={i}>
                                <p className="font-semibold">{cityObj.city}</p>
                                <p>{cityObj.desc}</p>
                            </li>
                        ))}
                    </ul>

                </div>

            </div>

            {/* links section */}

            <div className="w-full bg-gray-100 p-10">
                <div className="w-full max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-4">
                    <div>
                        <h2 className="text-xl font-semibold mb-4">Support</h2>
                        <ul className="space-y-2 text-gray-700 ">
                            <li className="cursor-pointer hover:underline hover:underline-offset-2">Help center</li>
                            <li className="cursor-pointer hover:underline hover:underline-offset-2">Get Help with a safety issue</li>
                            <li className="cursor-pointer hover:underline hover:underline-offset-2" >Air Cover</li>
                            <li className="cursor-pointer hover:underline hover:underline-offset-2">Anti-discrimination</li>
                            <li className="cursor-pointer hover:underline hover:underline-offset-2">Disability Support</li>
                            <li className="cursor-pointer hover:underline hover:underline-offset-2">Cancellation options</li>
                            <li className="cursor-pointer hover:underline hover:underline-offset-2">Report neighbourhood concern</li>
                        </ul>
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold mb-4">Hosting</h2>
                        <ul className="space-y-2 text-gray-700 ">
                            <li className="cursor-pointer hover:underline hover:underline-offset-2">Airbnb your home</li>
                            <li className="cursor-pointer hover:underline hover:underline-offset-2">Airbnb your experience</li>
                            <li className="cursor-pointer hover:underline hover:underline-offset-2">Airbnb your service</li>
                            <li className="cursor-pointer hover:underline hover:underline-offset-2">AirCover for host</li>
                            <li className="cursor-pointer hover:underline hover:underline-offset-2">Hosting resources</li>
                            <li className="cursor-pointer hover:underline hover:underline-offset-2">Community forum</li>
                            <li className="cursor-pointer hover:underline hover:underline-offset-2">Hosting responsibly</li>
                            <li className="cursor-pointer hover:underline hover:underline-offset-2">Join a free hosting class</li>
                            <li className="cursor-pointer hover:underline hover:underline-offset-2">Find a Co-host</li>
                            <li className="cursor-pointer hover:underline hover:underline-offset-2">Refer a host</li>
                        </ul>
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold mb-4">Support</h2>
                        <ul className="space-y-2 text-gray-700 ">
                            <li className="cursor-pointer hover:underline hover:underline-offset-2">2025 Summer Release</li>
                            <li className="cursor-pointer hover:underline hover:underline-offset-2">Newsroom</li>
                            <li className="cursor-pointer hover:underline hover:underline-offset-2">Careers</li>
                            <li className="cursor-pointer hover:underline hover:underline-offset-2">Investors</li>
                            <li className="cursor-pointer hover:underline hover:underline-offset-2">Airbnb.org emergency stay</li>
                        </ul>
                    </div>
                </div>
            </div>


            {/* Footer */}
            <div className="w-full pb-10 pt-10 bg-gray-100">
                <div className="flex flex-col lg:flex-row justify-between items-center gap-4 px-2">


                    <div className="flex flex-wrap text-gray-700 gap-3 text-md font-semibold">
                        <span>© 2025 Airbnb, Inc.</span>
                        <span className="cursor-pointer hover:underline">Privacy</span>
                        <span className="cursor-pointer hover:underline">Terms</span>
                        <span className="cursor-pointer hover:underline">Company details</span>
                    </div>


                    <div className="flex items-center gap-5 text-gray-800 text-sm flex-wrap justify-center lg:justify-end">


                        <div className="flex items-center gap-2 cursor-pointer">
                            <span><FiGlobe size={22} /></span> <span className="text-lg font-bold">English (IN)</span>
                        </div>

                        <div className="flex items-center gap-4">
                            <span><FaRupeeSign size={22} /></span>
                            <span className="text-lg font-bold">INR</span>
                        </div>



                        <div className="flex items-center gap-4 text-xl">
                            <FaFacebook size={22} className="fa-brands fa-facebook cursor-pointer" />
                            <FaInstagram size={22} className="fa-brands fa-facebook cursor-pointer" />
                            <BsTwitterX size={22} className="fa-brands fa-facebook cursor-pointer" />
                        </div>

                    </div>

                </div>
            </div>
            <footer className="w-full h-36 bg-gray-100">

            </footer>
        </div>
    )
}

export default Footer