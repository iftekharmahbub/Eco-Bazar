import React from 'react'
import { NavLink } from 'react-router-dom'
import { IoLocationOutline } from "react-icons/io5";
import Select from '../utils/Select';

const TopHeader = () => {
    const languages = [
        { id: 1, value: 'English', label: 'en' },
        { id: 2, value: 'Spanish', label: 'es' },
        { id: 3, value: 'French', label: 'fr' },
        { id: 4, value: 'German', label: 'de' },
        { id: 5, value: 'Chinese', label: 'zh' },
        { id: 6, value: 'Japanese', label: 'ja' },
        { id: 7, value: 'Russian', label: 'ru' },
        { id: 8, value: 'Italian', label: 'it' },
        { id: 9, value: 'Portuguese', label: 'pt' },
        { id: 10, value: 'Arabic', label: 'ar' }
    ];
    const currencies = [
        { id: 1, value: 'USD', label: '$' },
        { id: 2, value: 'EUR', label: '€' },
        { id: 3, value: 'GBP', label: '£' },
        { id: 4, value: 'JPY', label: '¥' },
        { id: 5, value: 'AUD', label: 'A$' },
        { id: 6, value: 'CAD', label: 'C$' },
        { id: 7, value: 'CHF', label: 'CHF' },
        { id: 8, value: 'CNY', label: '¥' },
        { id: 9, value: 'INR', label: '₹' },
        { id: 10, value: 'RUB', label: '₽' }
    ];
    return (
        <>
            <div className='bg-gren-gray-scale-50 px-3'>
                <div className="container grid grid-cols-1 lg:grid-cols-2 space-between">
                    <div className="flex justify-between items-center py-4">

                        <div className="location">
                            <p className='text-xs flex gap-2 items-center text-gren-gray-scale-700'>
                                <span className='text-xl'>
                                    <IoLocationOutline/>
                                </span>
                                Store Location: Lincoln- 344, Illinois, Chicago, USA
                            </p>
                        </div>

                    </div>
                        <div className="details hidden lg:flex gap-4 justify-end items-center text-gren-gray-scale-700">
                            <Select options={languages} placeholder="Lan" />
                            <Select options={currencies} placeholder="Cur" />
                        </div>
                </div>
            </div>
        </>
    )
}

export default TopHeader
