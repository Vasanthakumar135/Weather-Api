import React from 'react';
import WindIconImg from '../assets/wind.png';
import HumidityIconImg from '../assets/humidity.png';
import VisibilityIconImg from '../assets/visibility.png';
import SunriseIconImg from '../assets/sunrise.png';
import SunsetIconImg from '../assets/sunset.png';

const Icons = ({src,alt, className}) => {
    return <img src={src} alt={alt} className={`h-8 w-8 inline-block ${className}`}/>
}

export const windIcon = () => <Icons src={WindIconImg} alt="wind" className='animate-icon svg-hover'/>
export const humidityIcon = () => <Icons src={HumidityIconImg} alt="humidity" className='animate-icon svg-hover'/>
export const visibilityIcon = () => <Icons src={VisibilityIconImg} alt="visibility" className='powerful-pulse svg-hover'/>
export const sunriseIcon = () => <Icons src={SunriseIconImg} alt="sunrise" className='powerful-pulse svg-hover'/>
export const sunsetIcon = () => <Icons src={SunsetIconImg} alt="sunset" className='powerful-pulse svg-hover'/>