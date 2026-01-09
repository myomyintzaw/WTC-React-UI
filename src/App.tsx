import Hero from "./components/Hero";
import Nav from "./components/Nav";
import Stat from "./components/Stat";
import type {
  BoxingClassData,
  FooterData,
  HeroData,
  NavLinks,
  PricingData,
  StatData,
  TrainerData,
} from "./type/type";
import boxing_hero from "/boxing_hero.png";
import boxing_class_action from "/boxing_class_action.png";
import boxing_trainer_1 from "/boxing_trainer_1.png";
import cate from "/cate.jpg";
import beauty from "/beaut.jpg";
import images from "/images.jpg";
import BoxingClass from "./components/BoxingClass";
import Trainer from "./components/Trainer";
import Cta from "./components/Cta";
import Pricing from "./components/Pricing";
import Footer from "./components/Footer";





export default function App() {

  const navLinks: NavLinks[] = [
    { id: 1, name: "Home", href: "#home" },
    { id: 2, name: "About", href: "#about" },
    { id: 3, name: "Classes", href: "#classes" },
    // { id:0,name:"Trainers", href:"#trainers"},
    { id: 4, name: "Membership", href: "#membership" },
    { id: 5, name: "Contact", href: "#contact" },
  ];

  // const bookTrial=()=>{
  //   console.log("Book Trial Clicked");
  // };

  const heroData: HeroData = {
    title: "Forging Champions Daily",
    subtitle1: "ULEASH",
    subtitle2: "INNER WARRIOR",
    description:
      "More than just a gym.We are a family of fighters dedicated to the sweet science of boxing.Join the elite.",
    buttonLabel: "START FIGHTING",
    buttonLink: "#membership",
    image: boxing_hero,
  };

  const statData: StatData[] = [
    {
      id: 1,
      title: "Pro Coaches",
      count: "12+",
    },
    {
      id: 2,
      title: "Warriors",
      count: " 500+",
    },
    { id: 3, title: "Years Exp", count: "15+" },
    { id: 4, title: "Dedication", count: "100%" },
  ];

  const boxingClassData: BoxingClassData[] = [
    {
      id: 1,
      title1: "Beginner Friendly",
      title2: "BOXING BASICS",
      description:
        "Master the fundamentals:stance,footwork,and the six basic punches.",
      buttonLabel: "LEARN MORE",
      buttonLink: "#membership",
      image: boxing_class_action,
    },
    {
      id: 2,
      title1: "Advanced",
      title2: "PRO SPARRING",
      description:
        "Live contact under expert superision.Test your skills in the ring.",
      buttonLabel: "LEAEN MORE",
      buttonLink: "#membership",
      image: boxing_hero,
    },
    {
      id: 3,
      title1: "High Intensity",
      title2: " HIIT BOXING",
      description: "Burn 800+ calories in one session.High energy, heavy bags.",
      buttonLabel: "LEARN MORE",
      buttonLink: "#membership",
      image: boxing_trainer_1,
    },
  ];

  const trainerData: TrainerData[] = [
    {
      id: 1,
      image: boxing_trainer_1,
      trainer_name: 'MIKE "IRON" ROSS',
      description: "Head Coach / Ex-Pro",
    },
    {
      id: 2,
      image:images,
      trainer_name: 'SARAH "STINGER" LIN',
      description: "Cardio Expert",
    },
    {
      id: 3,
      image: cate,
      trainer_name: 'JOHN "THE TANK" DOE',
      description: "Strength & Conditioning",
    },
    {
      id: 4,
      image:beauty,
      trainer_name: 'MARCO "SNAKE" SILVA',
      description: "Footwork Specialist",
    },
  ];

  const pricingData:PricingData[]=[
    {
      id:1,
      title:"",
    course:"BEGINNER",
    fee:"$49",
    description1:"2 Classes per week",
    description2:"Gym Access (Peak)",
    description3:"Standard Equipment",
    description4:"",
    buttonLink:"Join Now",
    },

    {
      id:2,
      title:"MOST POPULAR",
      course:"WARRIOR",
      fee:"$89",
      description1:"Unlimited Classes",
      description2:"24/7 Gym Access",
      description3:"Sparring Sessions",
      description4:"Monthly Trainer Review",
      buttonLink:"JOIN NOW",
    },

    {
      id:3,
      title:"",
      course:"CHAMPION",
      fee:"$149",
      description1:"All Pro Features",
      description2:"1 Private Session / week",
      description3:"Custom Diet Plan",
      description4:"",
      buttonLink:"Join NOw",
    }
    
  ];


  const footerData:FooterData={
     description:"Located in the heart of the city, Iron Fist Elite Boxing Club is the premier destination for boxing entusiasts. From fitness to competition, we cover it all.",
    title1:"QUICK LINKS",
    title2:"CONTACT US",
    about1:"Our Story",
    about2:"Schedule",
    about3:"Trainers",
    about4:"Contact",
    address:"123 Boxing Way, New York, NY 10001",
    phone:"+1 (212) 555-0199",
  }

  


  return (
    <div>
      <>
      
        <Nav navLinks={navLinks} />

        <Hero heroData={heroData} />

        <Stat statData={statData} />

        <BoxingClass boxingClassData={boxingClassData} />

        <Trainer trainerData={trainerData} />

        <Cta/>

        <Pricing pricingData={pricingData}/>

        <Footer footerData={footerData}/>


  

    
      </>
    </div>
  );
}
