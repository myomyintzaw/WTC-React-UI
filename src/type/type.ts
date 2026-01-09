export interface NavLinks{
    id:number;
    name:string;
    href:string;
}


export interface HeroData{
    image:string;
    title:string;
    subtitle1:string;
    subtitle2:string;
    description:string;
    buttonLabel:string;
    buttonLink:string;
}


export interface StatData{
    id:number;
    title:string;
    count:string;
}

export interface BoxingClassData{
    id:number;
    title1:string;
    title2:string;
    description:string;
    buttonLabel:string;
    buttonLink:string;
    image:string;
}

export interface TrainerData{
    id:number;
    // image?:string | null | undefined;
    image?:string;   
    trainer_name:string;
    description:string;
}


export interface PricingData{
    id:number;
    title:string;
    course:string;
    fee:string;
    description1:string;
    description2:string;
    description3:string;
    description4:string;
    buttonLink:string;
}

export interface FooterData{
    description:string;
    title1:string;
    title2:string;
    about1:string;
    about2:string;
    about3:string;
    about4:string;
    address:string;
    phone:string;
}
