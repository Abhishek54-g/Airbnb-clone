import React from "react";
import { useRef } from 'react'
import { MdChevronLeft, MdChevronRight } from "react-icons/md";
import { FaStar, FaHeart } from "react-icons/fa"
import altImg from '../assest/goa-flat.jpg'
import flatA from '../assest/Delhi-flat.avif'
import goaB from '../assest/Goa-hotel2.avif'
import flatB from '../assest/Banglore-hotel1.avif'
import jyP from '../assest/goa-flat1.webp'
import goaFlat from '../assest/Delhi-flat2.avif'
import Gult from '../assest/Delhi-flat1.avif'
import Mogf from '../assest/banglore-hotel2.avif'



function Home() {

    const sliderRef1 = useRef(null);
    const sliderRef2 = useRef(null);
    const sliderRef3 = useRef(null);
    const sliderRef4 = useRef(null);
    const sliderRef5 = useRef(null);
    

    // scroll left-right using buttons
    const slideLeft = (ref) => {
        ref.current.scrollLeft -= 350;
    };
    const slideRight = (ref) => {
        ref.current.scrollLeft += 350;
    };

    const homes = [
        {
            id: 1,
            img: altImg,
            title: "Flats in Indore",
            price: "रू2203 for two nights",
            rating: "4.8",
        },
        {
            id: 2,
            img: flatA,
            title: "Villa in Goa",
            price: "रू5500 for two nights",
            rating: "4.9",
        },
        {
            id: 3,
            img: flatB,
            title: "Beach House",
            price: "रू4200 for two nights",
            rating: "4.7",
        },
        {
            id: 4,
            img: goaB,
            title: "Apartment in Delhi",
            price: "रू3200 for two nights",
            rating: "4.5",
        },
        {
            id: 5,
            img: jyP,
            title: "Luxury Room in Jaipur",
            price: "रू2500 for two nights",
            rating: "4.9",
        },
        {
            id: 6,
            img: goaFlat,
            title: "Flat in Mumbai",
            price: "रू4800 for two nights",
            rating: "4.8",
        },
        {
            id: 7,
            img: Gult,
            title: "Resort in Goa",
            price: "रू5800 for two nights",
            rating: "4.9",
        },
        {
            id: 8,
            img: Mogf,
            title: "Resort in Jaipur",
            price: "रू5800 for two nights",
            rating: "4.9",
        },
    ];

    // const list = ['Popular', 'Art & Culture', 'Beach', 'Mountain', 'Outdoors', 'Things to do']
    

    return (
        <div className="container w-full px-6 py-6 mx-auto bg-white">
            {/* section 1  */}

            <div className="flex flex-col itmes-center md:flex-row  mb-4 justify-between">

                <h2 className="text-xl font-semibold">Popular Homes in Goa</h2>


                <div className="flex gap-4">
                    <button
                        onClick={() => slideLeft(sliderRef1)}
                        className="p-1 rounded-full bg-gray-200 hover:bg-gray-300">
                        <MdChevronLeft size={18} />
                    </button>
                    <button
                        onClick={() => slideRight(sliderRef1)}
                        className="p-1 rounded-full bg-gray-200 hover:bg-gray-300">
                        <MdChevronRight size={18} />
                    </button>
                </div>
            </div>

            <div
                ref={sliderRef1}
                className="flex overflow-x-scroll scrollbar-hide scroll-smooth gap-4">

                {homes.map((home) => (
                    <div
                        key={home.id}
                        className="min-w-[230px] md:min-w-[250px] flex-shrink-0 rounded-2xl overflow-hidden shadow-md bg-white hover:shadow-xl transition-shadow duration-300"
                    >
                        {/* Top Image Section */}
                        <div className="relative">
                            <img
                                src={home.img}
                                alt={home.title}
                                className="w-full h-48 object-cover"
                            />

                            {/* Guest Favourite Tag */}
                            <div className="absolute top-2 left-2 bg-white text-black text-xs px-2 py-1 rounded-full font-semibold shadow-md">
                                Guest Favourite
                            </div>

                            {/* Heart Icon */}
                            <div className="absolute top-2 right-2 bg-white/70 p-2 rounded-full cursor-pointer hover:bg-pink-200 transition">
                                <FaHeart className="text-pink-600" />
                            </div>
                        </div>

                        {/* Bottom Section */}
                        <div className="p-3">
                            <h4 className="font-semibold text-gray-800">{home.title}</h4>
                            <div className="flex justify-between items-center mt-2">
                                <p className="text-gray-600 text-sm">{home.price}</p>
                                <div className="flex items-center text-sm text-yellow-500">
                                    <FaStar className="mr-1" />
                                    <span className="text-gray-800">{home.rating}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

            </div >

            {/* section 2 */}
            <div className="flex flex-col itmes-center md:flex-row mt-4  mb-4 justify-between">

                <h2 className="text-xl font-semibold">Popular Appartments in Indore</h2>


                <div className="flex gap-4">
                    <button
                        onClick={() => slideLeft(sliderRef2)}
                        className="p-1 rounded-full bg-gray-200 hover:bg-gray-300">
                        <MdChevronLeft size={18} />
                    </button>
                    <button
                        onClick={() => slideRight(sliderRef2)}
                        className="p-1 rounded-full bg-gray-200 hover:bg-gray-300">
                        <MdChevronRight size={18} />
                    </button>
                </div>
            </div>

            <div
                ref={sliderRef2}
                className="flex overflow-x-scroll scrollbar-hide scroll-smooth gap-4">

                {homes.map((home) => (
                    <div
                        key={home.id}
                        className="min-w-[230px] md:min-w-[250px] flex-shrink-0 rounded-2xl overflow-hidden shadow-md bg-white hover:shadow-xl transition-shadow duration-300"
                    >
                        {/* Top Image Section */}
                        <div className="relative">
                            <img
                                src={home.img}
                                alt={home.title}
                                className="w-full h-48 object-cover"
                            />

                            {/* Guest Favourite Tag */}
                            <div className="absolute top-2 left-2 bg-white text-black text-xs px-2 py-1 rounded-full font-semibold shadow-md">
                                Guest Favourite
                            </div>

                            {/* Heart Icon */}
                            <div className="absolute top-2 right-2 bg-white/70 p-2 rounded-full cursor-pointer hover:bg-pink-200 transition">
                                <FaHeart className="text-pink-600" />
                            </div>
                        </div>

                        {/* Bottom Section */}
                        <div className="p-3">
                            <h4 className="font-semibold text-gray-800">{home.title}</h4>
                            <div className="flex justify-between items-center mt-2">
                                <p className="text-gray-600 text-sm">{home.price}</p>
                                <div className="flex items-center text-sm text-yellow-500">
                                    <FaStar className="mr-1" />
                                    <span className="text-gray-800">{home.rating}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

            </div >

            {/* section 3 */}
            <div className="flex flex-col itmes-center md:flex-row mt-4 mb-4 justify-between">

                <h2 className="text-xl font-semibold">Popular Homes in Mumbai</h2>


                <div className="flex gap-4">
                    <button
                        onClick={() => slideLeft(sliderRef3)}
                        className="p-1 rounded-full bg-gray-200 hover:bg-gray-300">
                        <MdChevronLeft size={18} />
                    </button>
                    <button
                        onClick={() => slideRight(sliderRef3)}
                        className="p-1 rounded-full bg-gray-200 hover:bg-gray-300">
                        <MdChevronRight size={18} />
                    </button>
                </div>
            </div>

            <div
                ref={sliderRef3}
                className="flex overflow-x-scroll scrollbar-hide scroll-smooth gap-4">

                {homes.map((home) => (
                    <div
                        key={home.id}
                        className="min-w-[230px] md:min-w-[250px] flex-shrink-0 rounded-2xl overflow-hidden shadow-md bg-white hover:shadow-xl transition-shadow duration-300"
                    >
                        {/* Top Image Section */}
                        <div className="relative">
                            <img
                                src={home.img}
                                alt={home.title}
                                className="w-full h-48 object-cover"
                            />

                            {/* Guest Favourite Tag */}
                            <div className="absolute top-2 left-2 bg-white text-black text-xs px-2 py-1 rounded-full font-semibold shadow-md">
                                Guest Favourite
                            </div>

                            {/* Heart Icon */}
                            <div className="absolute top-2 right-2 bg-white/70 p-2 rounded-full cursor-pointer hover:bg-pink-200 transition">
                                <FaHeart className="text-pink-600" />
                            </div>
                        </div>

                        {/* Bottom Section */}
                        <div className="p-3">
                            <h4 className="font-semibold text-gray-800">{home.title}</h4>
                            <div className="flex justify-between items-center mt-2">
                                <p className="text-gray-600 text-sm">{home.price}</p>
                                <div className="flex items-center text-sm text-yellow-500">
                                    <FaStar className="mr-1" />
                                    <span className="text-gray-800">{home.rating}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

            </div >

            {/* section 4 */}
            <div className="flex flex-col itmes-center md:flex-row mt-4  mb-4 justify-between">

                <h2 className="text-xl font-semibold">Popular Homes in Dehli</h2>


                <div className="flex gap-4">
                    <button
                        onClick={() => slideLeft(sliderRef4)}
                        className="p-1 rounded-full bg-gray-200 hover:bg-gray-300">
                        <MdChevronLeft size={18} />
                    </button>
                    <button
                        onClick={() => slideRight(sliderRef4)}
                        className="p-1 rounded-full bg-gray-200 hover:bg-gray-300">
                        <MdChevronRight size={18} />
                    </button>
                </div>
            </div>

            <div
                ref={sliderRef4}
                className="flex overflow-x-scroll scrollbar-hide scroll-smooth gap-4">

                {homes.map((home) => (
                    <div
                        key={home.id}
                        className="min-w-[230px] md:min-w-[250px] flex-shrink-0 rounded-2xl overflow-hidden shadow-md bg-white hover:shadow-xl transition-shadow duration-300"
                    >
                        {/* Top Image Section */}
                        <div className="relative">
                            <img
                                src={home.img}
                                alt={home.title}
                                className="w-full h-48 object-cover"
                            />

                            {/* Guest Favourite Tag */}
                            <div className="absolute top-2 left-2 bg-white text-black text-xs px-2 py-1 rounded-full font-semibold shadow-md">
                                Guest Favourite
                            </div>

                            {/* Heart Icon */}
                            <div className="absolute top-2 right-2 bg-white/70 p-2 rounded-full cursor-pointer hover:bg-pink-200 transition">
                                <FaHeart className="text-pink-600" />
                            </div>
                        </div>

                        {/* Bottom Section */}
                        <div className="p-3">
                            <h4 className="font-semibold text-gray-800">{home.title}</h4>
                            <div className="flex justify-between items-center mt-2">
                                <p className="text-gray-600 text-sm">{home.price}</p>
                                <div className="flex items-center text-sm text-yellow-500">
                                    <FaStar className="mr-1" />
                                    <span className="text-gray-800">{home.rating}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

            </div >
            {/* section 5 */}
            <div className="flex flex-col itmes-center md:flex-row  mb-4 justify-between">

                <h2 className="text-xl font-semibold">Popular Homes in Kochi</h2>


                <div className="flex gap-4">
                    <button
                        onClick={() => slideLeft(sliderRef5)}
                        className="p-1 rounded-full bg-gray-200 hover:bg-gray-300">
                        <MdChevronLeft size={18} />
                    </button>
                    <button
                        onClick={() => slideRight(sliderRef5)}
                        className="p-1 rounded-full bg-gray-200 hover:bg-gray-300">
                        <MdChevronRight size={18} />
                    </button>
                </div>
            </div>

            <div
                ref={sliderRef5}
                className="flex overflow-x-scroll scrollbar-hide scroll-smooth gap-4">

                {homes.map((home) => (
                    <div
                        key={home.id}
                        className="min-w-[230px] md:min-w-[230px] flex-shrink-0 rounded-2xl overflow-hidden shadow-md bg-white hover:shadow-xl transition-shadow duration-300"
                    >
                        {/* Top Image Section */}
                        <div className="relative">
                            <img
                                src={home.img}
                                alt={home.title}
                                className="w-full h-48 object-cover"
                            />

                            {/* Guest Favourite Tag */}
                            <div className="absolute top-2 left-2 bg-white text-black text-xs px-2 py-1 rounded-full font-semibold shadow-md">
                                Guest Favourite
                            </div>

                            {/* Heart Icon */}
                            <div className="absolute top-2 right-2 bg-white/70 p-2 rounded-full cursor-pointer hover:bg-pink-200 transition">
                                <FaHeart className="text-pink-600" />
                            </div>
                        </div>

                        {/* Bottom Section */}
                        <div className="p-3">
                            <h4 className="font-semibold text-gray-800">{home.title}</h4>
                            <div className="flex justify-between items-center mt-2">
                                <p className="text-gray-600 text-sm">{home.price}</p>
                                <div className="flex items-center text-sm text-yellow-500">
                                    <FaStar className="mr-1" />
                                    <span className="text-gray-800">{home.rating}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

            </div >


            

        </div >
    )
}


export default Home
