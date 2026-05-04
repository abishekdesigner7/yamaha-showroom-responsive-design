// Seed the SQLite database with all bikes, scooters, EVs and specs.
// Idempotent: re-running replaces all rows so the DB matches this file.
import { db } from './db.js';

const motorcycles = [
  { name:'R3',                  series:'r',  img:'yamaha-r3.webp',         price:'₹3.39 Lakh', engine:'321cc', mileage:'30 km/l',   fuel:'Petrol' },
  { name:'R15 M',               series:'r',  img:'yamaha-r15m.webp',       price:'₹1.84 Lakh', engine:'155cc', mileage:'45 km/l',   fuel:'Petrol' },
  { name:'R15 V4',              series:'r',  img:'yamaha-r15v4.webp',      price:'₹1.66 Lakh', engine:'155cc', mileage:'56.7 km/l', fuel:'Petrol' },
  { name:'R15 S',               series:'r',  img:'yamaha-r15s.webp',       price:'₹1.51 Lakh', engine:'155cc', mileage:'40.8 km/l', fuel:'Petrol' },
  { name:'MT-03',               series:'mt', img:'yamaha-mt03.webp',       price:'₹3.30 Lakh', engine:'321cc', mileage:'30 km/l',   fuel:'Petrol' },
  { name:'MT-15 v2.0',          series:'mt', img:'yamaha-mt15.webp',       price:'₹1.59 Lakh', engine:'155cc', mileage:'45 km/l',   fuel:'Petrol' },
  { name:'XSR 155',             series:'xsr',img:'yamaha-xsr155.webp',     price:'₹1.50 Lakh', engine:'155cc', mileage:'45 km/l',   fuel:'Petrol' },
  { name:'FZ-S Fi Hybrid',      series:'fz', img:'yamaha-fzs-hybrid.webp', price:'₹1.33 Lakh', engine:'149cc', mileage:'45 km/l',   fuel:'Petrol' },
  { name:'FZ-S Fi',             series:'fz', img:'yamaha-fzs-fi.webp',     price:'₹1.26 Lakh', engine:'149cc', mileage:'45 km/l',   fuel:'Petrol' },
  { name:'FZ Rave',             series:'fz', img:'yamaha-fzrace.webp',     price:'₹1.32 Lakh', engine:'149cc', mileage:'45 km/l',   fuel:'Petrol' },
  { name:'FZ Fi',               series:'fz', img:'yamaha-fzfi.webp',       price:'₹1.18 Lakh', engine:'149cc', mileage:'45 km/l',   fuel:'Petrol' },
  { name:'FZ-S Fi Ver 4.0 DLX', series:'fz', img:'yamaha-fzs-fi-v4.webp',  price:'₹1.20 Lakh', engine:'149cc', mileage:'45 km/l',   fuel:'Petrol' },
  { name:'FZ Fi Ver 4.0',       series:'fz', img:'yamaha-fzfi-v4.webp',    price:'₹1.16 Lakh', engine:'149cc', mileage:'45 km/l',   fuel:'Petrol' },
  { name:'FZ-X Hybrid',         series:'xsr',img:'yamaha-fzx-hybrid.webp', price:'₹1.38 Lakh', engine:'149cc', mileage:'45 km/l',   fuel:'Petrol' },
  { name:'FZ-X',                series:'xsr',img:'yamaha-fzx.webp',        price:'₹1.21 Lakh', engine:'149cc', mileage:'45 km/l',   fuel:'Petrol' },
];

const scooters = [
  { name:'Aerox 155 Version S',       img:'yamaha-aerox155vs.webp',       price:'₹1.49 Lakh', engine:'155cc', mileage:'50 km/l', fuel:'Petrol' },
  { name:'Aerox 155',                 img:'yamaha-aerox155.webp',         price:'₹1.40 Lakh', engine:'155cc', mileage:'40 km/l', fuel:'Petrol' },
  { name:'RayZR Street Rally 125 Fi', img:'yamaha-rayzr-streetrally.webp',price:'₹89,830',    engine:'125cc', mileage:'50 km/l', fuel:'Petrol' },
  { name:'RayZR 125 Fi',              img:'yamaha-rayzr125.webp',         price:'₹74,960',    engine:'125cc', mileage:'50 km/l', fuel:'Petrol' },
  { name:'New Fascino 125 Fi',        img:'yamaha-fascino-new.webp',      price:'₹86,500',    engine:'125cc', mileage:'53 km/l', fuel:'Petrol' },
  { name:'Fascino 125 Fi',            img:'yamaha-fascino125.webp',       price:'₹76,500',    engine:'125cc', mileage:'50 km/l', fuel:'Petrol' },
];

const evs = [
  { name:'EC-06',   img:'yamaha-ec06.webp',    price:'₹1.42 Lakh', topspeed:'79 km/hr', battery:'4 kW', range:'169 km', isEV:true },
  { name:'Aerox E', img:'yamaha-aerox-e.webp', soon:true, isEV:true },
];

const specs = {
  'r3': {
    tagline: 'Hyper Sport · Twin Cylinder',
    highlights: ['Liquid-cooled twin cylinder', 'Slipper clutch', 'Inverted fork', 'Aluminium swingarm'],
    engine: { Type:'Liquid-cooled, 4-stroke, DOHC, Parallel Twin', Displacement:'321 cc', 'Max Power':'42 PS @ 10,750 rpm', 'Max Torque':'29.5 Nm @ 9,000 rpm', Transmission:'6-Speed Constant Mesh', 'Fuel Supply':'Fuel Injection', Starting:'Electric' },
    dimensions: { Length:'2,090 mm', Width:'730 mm', Height:'1,140 mm', Wheelbase:'1,380 mm', 'Ground Clearance':'160 mm', 'Seat Height':'780 mm', 'Kerb Weight':'170 kg', 'Fuel Capacity':'14 L' },
    chassis: { Frame:'Diamond, Steel', 'Front Suspension':'Telescopic Inverted Fork', 'Rear Suspension':'Swingarm (Link Suspension)', 'Front Brake':'Hydraulic Single Disc, 298 mm', 'Rear Brake':'Hydraulic Single Disc, 220 mm', 'Front Tyre':'110/70-17 Tubeless', 'Rear Tyre':'140/70-17 Tubeless' },
  },
  'r15-m': {
    tagline: 'M-Series · Race-bred Supersport',
    highlights: ['Quick Shifter', 'Traction Control', 'Aluminium Swingarm', 'Bluetooth Y-Connect'],
    engine: { Type:'Liquid-cooled, 4-stroke, SOHC, 4-Valve, Single Cylinder', Displacement:'155 cc', 'Max Power':'18.4 PS @ 10,000 rpm', 'Max Torque':'14.2 Nm @ 7,500 rpm', Transmission:'6-Speed Constant Mesh', 'Fuel Supply':'Fuel Injection', Starting:'Electric' },
    dimensions: { Length:'1,990 mm', Width:'725 mm', Height:'1,135 mm', Wheelbase:'1,325 mm', 'Ground Clearance':'170 mm', 'Seat Height':'815 mm', 'Kerb Weight':'141 kg', 'Fuel Capacity':'11 L' },
    chassis: { Frame:'Deltabox', 'Front Suspension':'Telescopic Upside-down Fork', 'Rear Suspension':'Linked-type Monocross', 'Front Brake':'Hydraulic Single Disc, 282 mm', 'Rear Brake':'Hydraulic Single Disc, 220 mm', 'Front Tyre':'100/80-17 Tubeless', 'Rear Tyre':'140/70-17 Tubeless' },
  },
  'r15-v4': {
    tagline: 'R-Series · We R Racing Perfection',
    highlights: ['Variable Valve Actuation (VVA)', 'Slipper Clutch', 'Traction Control', 'Bi-functional LED Headlight'],
    engine: { Type:'Liquid-cooled, 4-stroke, SOHC, 4-Valve, Single Cylinder', Displacement:'155 cc', 'Max Power':'18.4 PS @ 10,000 rpm', 'Max Torque':'14.2 Nm @ 7,500 rpm', Transmission:'6-Speed Constant Mesh', 'Fuel Supply':'Fuel Injection', Starting:'Electric' },
    dimensions: { Length:'1,990 mm', Width:'725 mm', Height:'1,135 mm', Wheelbase:'1,325 mm', 'Ground Clearance':'170 mm', 'Seat Height':'815 mm', 'Kerb Weight':'141 kg', 'Fuel Capacity':'11 L' },
    chassis: { Frame:'Deltabox', 'Front Suspension':'Telescopic Upside-down Fork', 'Rear Suspension':'Linked-type Monocross', 'Front Brake':'Hydraulic Single Disc, 282 mm', 'Rear Brake':'Hydraulic Single Disc, 220 mm', 'Front Tyre':'100/80-17M/C 52P', 'Rear Tyre':'140/70-R17 M/C 66H' },
  },
  'r15-s': {
    tagline: 'R-Series · Pure Sport Heritage',
    highlights: ['Single-channel ABS', 'LED Headlight', 'Slipper Clutch', 'Aggressive Stance'],
    engine: { Type:'Liquid-cooled, 4-stroke, SOHC, 4-Valve, Single Cylinder', Displacement:'155 cc', 'Max Power':'18.4 PS @ 10,000 rpm', 'Max Torque':'14.2 Nm @ 7,500 rpm', Transmission:'6-Speed Constant Mesh', 'Fuel Supply':'Fuel Injection', Starting:'Electric' },
    dimensions: { Length:'1,990 mm', Width:'725 mm', Height:'1,135 mm', Wheelbase:'1,325 mm', 'Ground Clearance':'170 mm', 'Seat Height':'815 mm', 'Kerb Weight':'141 kg', 'Fuel Capacity':'11 L' },
    chassis: { Frame:'Deltabox', 'Front Suspension':'Telescopic Fork', 'Rear Suspension':'Linked-type Monocross', 'Front Brake':'Hydraulic Single Disc, 282 mm', 'Rear Brake':'Hydraulic Single Disc, 220 mm', 'Front Tyre':'100/80-17 Tubeless', 'Rear Tyre':'140/70-17 Tubeless' },
  },
  'mt-03': {
    tagline: 'Hyper Naked · The Dark Side of Japan',
    highlights: ['Twin-cylinder Engine', 'Assist & Slipper Clutch', 'Inverted Fork', 'Bi-functional LED Headlight'],
    engine: { Type:'Liquid-cooled, 4-stroke, DOHC, Parallel Twin', Displacement:'321 cc', 'Max Power':'42 PS @ 10,750 rpm', 'Max Torque':'29.5 Nm @ 9,000 rpm', Transmission:'6-Speed Constant Mesh', 'Fuel Supply':'Fuel Injection', Starting:'Electric' },
    dimensions: { Length:'2,090 mm', Width:'755 mm', Height:'1,035 mm', Wheelbase:'1,380 mm', 'Ground Clearance':'160 mm', 'Seat Height':'780 mm', 'Kerb Weight':'168 kg', 'Fuel Capacity':'14 L' },
    chassis: { Frame:'Diamond, Steel', 'Front Suspension':'Telescopic Inverted Fork', 'Rear Suspension':'Swingarm (Link Suspension)', 'Front Brake':'Hydraulic Single Disc, 298 mm', 'Rear Brake':'Hydraulic Single Disc, 220 mm', 'Front Tyre':'110/70-17 Tubeless', 'Rear Tyre':'140/70-17 Tubeless' },
  },
  'mt-15-v2-0': {
    tagline: 'MT-Series · Hyper Naked',
    highlights: ['Variable Valve Actuation', 'Inverted Front Forks', 'Aluminium Swingarm', 'Dual-channel ABS'],
    engine: { Type:'Liquid-cooled, 4-stroke, SOHC, 4-Valve, Single Cylinder', Displacement:'155 cc', 'Max Power':'18.4 PS @ 10,000 rpm', 'Max Torque':'14.1 Nm @ 7,500 rpm', Transmission:'6-Speed Constant Mesh', 'Fuel Supply':'Fuel Injection', Starting:'Electric' },
    dimensions: { Length:'1,990 mm', Width:'810 mm', Height:'1,070 mm', Wheelbase:'1,335 mm', 'Ground Clearance':'170 mm', 'Seat Height':'810 mm', 'Kerb Weight':'141 kg', 'Fuel Capacity':'10 L' },
    chassis: { Frame:'Deltabox', 'Front Suspension':'Telescopic Upside-down Fork', 'Rear Suspension':'Linked-type Monocross', 'Front Brake':'Hydraulic Single Disc, 282 mm', 'Rear Brake':'Hydraulic Single Disc, 220 mm', 'Front Tyre':'100/80-17 Tubeless', 'Rear Tyre':'140/70-17 Tubeless' },
  },
  'xsr-155': {
    tagline: 'Heritage · Build Your Own Way',
    highlights: ['Retro Roadster Style', 'VVA Engine', 'Round LED Headlamp', 'Block-pattern Tyres'],
    engine: { Type:'Liquid-cooled, 4-stroke, SOHC, 4-Valve, Single Cylinder', Displacement:'155 cc', 'Max Power':'19.3 PS @ 10,000 rpm', 'Max Torque':'14.7 Nm @ 8,500 rpm', Transmission:'6-Speed Constant Mesh', 'Fuel Supply':'Fuel Injection', Starting:'Electric' },
    dimensions: { Length:'2,007 mm', Width:'804 mm', Height:'1,118 mm', Wheelbase:'1,330 mm', 'Ground Clearance':'170 mm', 'Seat Height':'810 mm', 'Kerb Weight':'134 kg', 'Fuel Capacity':'10.4 L' },
    chassis: { Frame:'Deltabox', 'Front Suspension':'Telescopic Upside-down Fork', 'Rear Suspension':'Swingarm (Link Suspension)', 'Front Brake':'Hydraulic Single Disc, 282 mm', 'Rear Brake':'Hydraulic Single Disc, 230 mm', 'Front Tyre':'110/70-17 Tubeless', 'Rear Tyre':'140/70-17 Tubeless' },
  },
  'fz-s-fi-hybrid': {
    tagline: 'Street Naked · Smart Motor Generator',
    highlights: ['Smart Motor Generator (SMG)', 'Y-Connect Bluetooth', 'Stop & Start System', 'LCD Negative Display'],
    engine: { Type:'Air-cooled, 4-stroke, SOHC, 2-Valve, Single Cylinder', Displacement:'149 cc', 'Max Power':'12.4 PS @ 7,250 rpm', 'Max Torque':'13.3 Nm @ 5,500 rpm', Transmission:'5-Speed Constant Mesh', 'Fuel Supply':'Fuel Injection', Starting:'Electric (Silent)' },
    dimensions: { Length:'1,990 mm', Width:'780 mm', Height:'1,080 mm', Wheelbase:'1,330 mm', 'Ground Clearance':'165 mm', 'Seat Height':'790 mm', 'Kerb Weight':'137 kg', 'Fuel Capacity':'13 L' },
    chassis: { Frame:'Diamond', 'Front Suspension':'Telescopic Fork', 'Rear Suspension':'Swingarm (Link-type Monocross)', 'Front Brake':'Hydraulic Single Disc, 282 mm', 'Rear Brake':'Hydraulic Single Disc, 220 mm', 'Front Tyre':'100/80-17 Tubeless', 'Rear Tyre':'140/60-R17 Tubeless' },
  },
  'fz-s-fi': {
    tagline: 'Street Naked · The Lord of the Streets',
    highlights: ['Aggressive Streetfighter', 'Single-channel ABS', 'LED Headlight', 'Y-Connect App'],
    engine: { Type:'Air-cooled, 4-stroke, SOHC, 2-Valve, Single Cylinder', Displacement:'149 cc', 'Max Power':'12.4 PS @ 7,250 rpm', 'Max Torque':'13.3 Nm @ 5,500 rpm', Transmission:'5-Speed Constant Mesh', 'Fuel Supply':'Fuel Injection', Starting:'Electric' },
    dimensions: { Length:'1,990 mm', Width:'780 mm', Height:'1,080 mm', Wheelbase:'1,330 mm', 'Ground Clearance':'165 mm', 'Seat Height':'790 mm', 'Kerb Weight':'135 kg', 'Fuel Capacity':'13 L' },
    chassis: { Frame:'Diamond', 'Front Suspension':'Telescopic Fork', 'Rear Suspension':'Swingarm (Link-type Monocross)', 'Front Brake':'Hydraulic Single Disc, 282 mm', 'Rear Brake':'Hydraulic Single Disc, 220 mm', 'Front Tyre':'100/80-17 Tubeless', 'Rear Tyre':'140/60-R17 Tubeless' },
  },
  'fz-rave': {
    tagline: 'Street Naked · Premium Style',
    highlights: ['Trellis-style Frame', 'LED Headlight', 'Single-channel ABS', 'Step-up Seat'],
    engine: { Type:'Air-cooled, 4-stroke, SOHC, 2-Valve, Single Cylinder', Displacement:'149 cc', 'Max Power':'12.4 PS @ 7,250 rpm', 'Max Torque':'13.3 Nm @ 5,500 rpm', Transmission:'5-Speed Constant Mesh', 'Fuel Supply':'Fuel Injection', Starting:'Electric' },
    dimensions: { Length:'1,990 mm', Width:'780 mm', Height:'1,080 mm', Wheelbase:'1,330 mm', 'Ground Clearance':'165 mm', 'Seat Height':'790 mm', 'Kerb Weight':'135 kg', 'Fuel Capacity':'13 L' },
    chassis: { Frame:'Diamond', 'Front Suspension':'Telescopic Fork', 'Rear Suspension':'Swingarm (Link-type Monocross)', 'Front Brake':'Hydraulic Single Disc, 282 mm', 'Rear Brake':'Hydraulic Single Disc, 220 mm', 'Front Tyre':'100/80-17 Tubeless', 'Rear Tyre':'140/60-R17 Tubeless' },
  },
  'fz-fi': {
    tagline: 'Street Naked · The Dark Knight',
    highlights: ['Muscular Tank Design', 'LED Headlight', 'Single-channel ABS', 'Yamaha Reliability'],
    engine: { Type:'Air-cooled, 4-stroke, SOHC, 2-Valve, Single Cylinder', Displacement:'149 cc', 'Max Power':'12.4 PS @ 7,250 rpm', 'Max Torque':'13.3 Nm @ 5,500 rpm', Transmission:'5-Speed Constant Mesh', 'Fuel Supply':'Fuel Injection', Starting:'Electric' },
    dimensions: { Length:'1,990 mm', Width:'780 mm', Height:'1,080 mm', Wheelbase:'1,330 mm', 'Ground Clearance':'165 mm', 'Seat Height':'790 mm', 'Kerb Weight':'135 kg', 'Fuel Capacity':'13 L' },
    chassis: { Frame:'Diamond', 'Front Suspension':'Telescopic Fork', 'Rear Suspension':'Swingarm', 'Front Brake':'Hydraulic Single Disc, 282 mm', 'Rear Brake':'Hydraulic Single Disc, 220 mm', 'Front Tyre':'100/80-17 Tubeless', 'Rear Tyre':'140/60-R17 Tubeless' },
  },
  'fz-s-fi-ver-4-0-dlx': {
    tagline: 'Street Naked · Ver 4.0 Deluxe',
    highlights: ['Bluetooth Y-Connect', 'Side Stand Engine Cut-off', 'Bi-functional LED', 'Negative LCD Display'],
    engine: { Type:'Air-cooled, 4-stroke, SOHC, 2-Valve, Single Cylinder', Displacement:'149 cc', 'Max Power':'12.4 PS @ 7,250 rpm', 'Max Torque':'13.3 Nm @ 5,500 rpm', Transmission:'5-Speed Constant Mesh', 'Fuel Supply':'Fuel Injection', Starting:'Electric' },
    dimensions: { Length:'1,990 mm', Width:'780 mm', Height:'1,080 mm', Wheelbase:'1,330 mm', 'Ground Clearance':'165 mm', 'Seat Height':'790 mm', 'Kerb Weight':'137 kg', 'Fuel Capacity':'13 L' },
    chassis: { Frame:'Diamond', 'Front Suspension':'Telescopic Fork', 'Rear Suspension':'Swingarm (Link-type Monocross)', 'Front Brake':'Hydraulic Single Disc, 282 mm', 'Rear Brake':'Hydraulic Single Disc, 220 mm', 'Front Tyre':'100/80-17 Tubeless', 'Rear Tyre':'140/60-R17 Tubeless' },
  },
  'fz-fi-ver-4-0': {
    tagline: 'Street Naked · Ver 4.0',
    highlights: ['Side Stand Engine Cut-off', 'Bi-functional LED', 'LCD Display', 'Single-channel ABS'],
    engine: { Type:'Air-cooled, 4-stroke, SOHC, 2-Valve, Single Cylinder', Displacement:'149 cc', 'Max Power':'12.4 PS @ 7,250 rpm', 'Max Torque':'13.3 Nm @ 5,500 rpm', Transmission:'5-Speed Constant Mesh', 'Fuel Supply':'Fuel Injection', Starting:'Electric' },
    dimensions: { Length:'1,990 mm', Width:'780 mm', Height:'1,080 mm', Wheelbase:'1,330 mm', 'Ground Clearance':'165 mm', 'Seat Height':'790 mm', 'Kerb Weight':'135 kg', 'Fuel Capacity':'13 L' },
    chassis: { Frame:'Diamond', 'Front Suspension':'Telescopic Fork', 'Rear Suspension':'Swingarm (Link-type Monocross)', 'Front Brake':'Hydraulic Single Disc, 282 mm', 'Rear Brake':'Hydraulic Single Disc, 220 mm', 'Front Tyre':'100/80-17 Tubeless', 'Rear Tyre':'140/60-R17 Tubeless' },
  },
  'fz-x-hybrid': {
    tagline: 'Neo-retro · Crafted Adventure',
    highlights: ['Smart Motor Generator', 'Crawl Assist', 'Round LED Headlamp', 'Block-pattern Tyres'],
    engine: { Type:'Air-cooled, 4-stroke, SOHC, 2-Valve, Single Cylinder', Displacement:'149 cc', 'Max Power':'12.4 PS @ 7,250 rpm', 'Max Torque':'13.3 Nm @ 5,500 rpm', Transmission:'5-Speed Constant Mesh', 'Fuel Supply':'Fuel Injection', Starting:'Electric (Silent)' },
    dimensions: { Length:'2,020 mm', Width:'785 mm', Height:'1,115 mm', Wheelbase:'1,330 mm', 'Ground Clearance':'165 mm', 'Seat Height':'810 mm', 'Kerb Weight':'139 kg', 'Fuel Capacity':'10 L' },
    chassis: { Frame:'Diamond', 'Front Suspension':'Telescopic Fork', 'Rear Suspension':'Swingarm (Link-type Monocross)', 'Front Brake':'Hydraulic Single Disc, 282 mm', 'Rear Brake':'Hydraulic Single Disc, 220 mm', 'Front Tyre':'100/80-17 Tubeless', 'Rear Tyre':'140/60-R17 Tubeless' },
  },
  'fz-x': {
    tagline: 'Neo-retro · Crafted Adventure',
    highlights: ['Round LED Headlamp', 'USB Charger', 'Side Stand Cut-off', 'Block-pattern Tyres'],
    engine: { Type:'Air-cooled, 4-stroke, SOHC, 2-Valve, Single Cylinder', Displacement:'149 cc', 'Max Power':'12.4 PS @ 7,250 rpm', 'Max Torque':'13.3 Nm @ 5,500 rpm', Transmission:'5-Speed Constant Mesh', 'Fuel Supply':'Fuel Injection', Starting:'Electric' },
    dimensions: { Length:'2,020 mm', Width:'785 mm', Height:'1,115 mm', Wheelbase:'1,330 mm', 'Ground Clearance':'165 mm', 'Seat Height':'810 mm', 'Kerb Weight':'139 kg', 'Fuel Capacity':'10 L' },
    chassis: { Frame:'Diamond', 'Front Suspension':'Telescopic Fork', 'Rear Suspension':'Swingarm (Link-type Monocross)', 'Front Brake':'Hydraulic Single Disc, 282 mm', 'Rear Brake':'Hydraulic Single Disc, 220 mm', 'Front Tyre':'100/80-17 Tubeless', 'Rear Tyre':'140/60-R17 Tubeless' },
  },
  'aerox-155-version-s': {
    tagline: 'Sport Scooter · MAXI Style',
    highlights: ['Variable Valve Actuation', 'Smart Key System', 'Y-Connect App', 'LED Lighting'],
    engine: { Type:'Liquid-cooled, 4-stroke, SOHC, 4-Valve, Single Cylinder', Displacement:'155 cc', 'Max Power':'15 PS @ 8,000 rpm', 'Max Torque':'13.9 Nm @ 6,500 rpm', Transmission:'V-belt Automatic', 'Fuel Supply':'Fuel Injection', Starting:'Smart Motor Generator' },
    dimensions: { Length:'1,980 mm', Width:'700 mm', Height:'1,150 mm', Wheelbase:'1,350 mm', 'Ground Clearance':'145 mm', 'Seat Height':'790 mm', 'Kerb Weight':'126 kg', 'Fuel Capacity':'5.5 L' },
    chassis: { Frame:'Underbone', 'Front Suspension':'Telescopic Fork', 'Rear Suspension':'Unit Swing', 'Front Brake':'Hydraulic Single Disc, 230 mm', 'Rear Brake':'Hydraulic Single Disc, 230 mm', 'Front Tyre':'110/80-14 Tubeless', 'Rear Tyre':'140/70-14 Tubeless' },
  },
  'aerox-155': {
    tagline: 'Sport Scooter · MAXI Style',
    highlights: ['Variable Valve Actuation', 'Y-Connect App', 'LED Lighting', 'Sport Riding Position'],
    engine: { Type:'Liquid-cooled, 4-stroke, SOHC, 4-Valve, Single Cylinder', Displacement:'155 cc', 'Max Power':'15 PS @ 8,000 rpm', 'Max Torque':'13.9 Nm @ 6,500 rpm', Transmission:'V-belt Automatic', 'Fuel Supply':'Fuel Injection', Starting:'Electric' },
    dimensions: { Length:'1,980 mm', Width:'700 mm', Height:'1,150 mm', Wheelbase:'1,350 mm', 'Ground Clearance':'145 mm', 'Seat Height':'790 mm', 'Kerb Weight':'126 kg', 'Fuel Capacity':'5.5 L' },
    chassis: { Frame:'Underbone', 'Front Suspension':'Telescopic Fork', 'Rear Suspension':'Unit Swing', 'Front Brake':'Hydraulic Single Disc, 230 mm', 'Rear Brake':'Hydraulic Single Disc, 230 mm', 'Front Tyre':'110/80-14 Tubeless', 'Rear Tyre':'140/70-14 Tubeless' },
  },
  'rayzr-street-rally-125-fi': {
    tagline: 'Hybrid · Street Rally Edition',
    highlights: ['Smart Motor Generator', 'Stop & Start System', 'LED Headlight', 'Block-pattern Tyres'],
    engine: { Type:'Air-cooled, 4-stroke, SOHC, 2-Valve, Single Cylinder', Displacement:'125 cc', 'Max Power':'8.2 PS @ 6,500 rpm', 'Max Torque':'10.3 Nm @ 5,000 rpm', Transmission:'V-belt Automatic', 'Fuel Supply':'Fuel Injection', Starting:'Smart Motor Generator (Silent)' },
    dimensions: { Length:'1,820 mm', Width:'685 mm', Height:'1,135 mm', Wheelbase:'1,280 mm', 'Ground Clearance':'145 mm', 'Seat Height':'785 mm', 'Kerb Weight':'104 kg', 'Fuel Capacity':'5.2 L' },
    chassis: { Frame:'Underbone', 'Front Suspension':'Telescopic Fork', 'Rear Suspension':'Unit Swing', 'Front Brake':'Hydraulic Single Disc', 'Rear Brake':'Drum', 'Front Tyre':'100/80-12 Tubeless', 'Rear Tyre':'110/80-12 Tubeless' },
  },
  'rayzr-125-fi': {
    tagline: 'Hybrid · Street Sport',
    highlights: ['Smart Motor Generator', 'Stop & Start System', 'Y-Connect App', 'LED Headlight'],
    engine: { Type:'Air-cooled, 4-stroke, SOHC, 2-Valve, Single Cylinder', Displacement:'125 cc', 'Max Power':'8.2 PS @ 6,500 rpm', 'Max Torque':'10.3 Nm @ 5,000 rpm', Transmission:'V-belt Automatic', 'Fuel Supply':'Fuel Injection', Starting:'Smart Motor Generator (Silent)' },
    dimensions: { Length:'1,820 mm', Width:'685 mm', Height:'1,135 mm', Wheelbase:'1,280 mm', 'Ground Clearance':'145 mm', 'Seat Height':'785 mm', 'Kerb Weight':'103 kg', 'Fuel Capacity':'5.2 L' },
    chassis: { Frame:'Underbone', 'Front Suspension':'Telescopic Fork', 'Rear Suspension':'Unit Swing', 'Front Brake':'Hydraulic Single Disc', 'Rear Brake':'Drum', 'Front Tyre':'100/80-12 Tubeless', 'Rear Tyre':'110/80-12 Tubeless' },
  },
  'new-fascino-125-fi': {
    tagline: 'Hybrid · Style Icon',
    highlights: ['Smart Motor Generator', 'Stop & Start System', 'Bluetooth Y-Connect', 'LED Headlight'],
    engine: { Type:'Air-cooled, 4-stroke, SOHC, 2-Valve, Single Cylinder', Displacement:'125 cc', 'Max Power':'8.2 PS @ 6,500 rpm', 'Max Torque':'10.3 Nm @ 5,000 rpm', Transmission:'V-belt Automatic', 'Fuel Supply':'Fuel Injection', Starting:'Smart Motor Generator (Silent)' },
    dimensions: { Length:'1,820 mm', Width:'685 mm', Height:'1,150 mm', Wheelbase:'1,280 mm', 'Ground Clearance':'145 mm', 'Seat Height':'775 mm', 'Kerb Weight':'105 kg', 'Fuel Capacity':'5.2 L' },
    chassis: { Frame:'Underbone', 'Front Suspension':'Telescopic Fork', 'Rear Suspension':'Unit Swing', 'Front Brake':'Hydraulic Single Disc', 'Rear Brake':'Drum', 'Front Tyre':'90/100-10 Tubeless', 'Rear Tyre':'90/100-10 Tubeless' },
  },
  'fascino-125-fi': {
    tagline: 'Style Icon · My Style My Vibe',
    highlights: ['Side Stand Cut-off', 'Bluetooth Y-Connect', 'LED Headlight', 'Stylish Design'],
    engine: { Type:'Air-cooled, 4-stroke, SOHC, 2-Valve, Single Cylinder', Displacement:'125 cc', 'Max Power':'8.2 PS @ 6,500 rpm', 'Max Torque':'10.3 Nm @ 5,000 rpm', Transmission:'V-belt Automatic', 'Fuel Supply':'Fuel Injection', Starting:'Electric' },
    dimensions: { Length:'1,820 mm', Width:'685 mm', Height:'1,150 mm', Wheelbase:'1,280 mm', 'Ground Clearance':'145 mm', 'Seat Height':'775 mm', 'Kerb Weight':'104 kg', 'Fuel Capacity':'5.2 L' },
    chassis: { Frame:'Underbone', 'Front Suspension':'Telescopic Fork', 'Rear Suspension':'Unit Swing', 'Front Brake':'Hydraulic Single Disc', 'Rear Brake':'Drum', 'Front Tyre':'90/100-10 Tubeless', 'Rear Tyre':'90/100-10 Tubeless' },
  },
  'ec-06': {
    tagline: 'Electric · Feel the Spark',
    highlights: ['4 kW Battery', '169 km Range (IDC)', '79 km/hr Top Speed', 'Zero Emissions'],
    engine: { Type:'Permanent Magnet Synchronous Motor', 'Battery Capacity':'4 kW', 'Range (IDC)':'169 km', 'Top Speed':'79 km/hr', Transmission:'Direct Drive', Starting:'Electric' },
    dimensions: { Length:'1,820 mm', Width:'685 mm', Height:'1,135 mm', Wheelbase:'1,280 mm', 'Ground Clearance':'145 mm', 'Seat Height':'790 mm', 'Kerb Weight':'95 kg' },
    chassis: { Frame:'Underbone', 'Front Suspension':'Telescopic Fork', 'Rear Suspension':'Unit Swing', 'Front Brake':'Hydraulic Single Disc', 'Rear Brake':'Drum', 'Front Tyre':'100/80-12 Tubeless', 'Rear Tyre':'110/80-12 Tubeless' },
  },
  'aerox-e': {
    tagline: 'Electric · Coming Soon',
    highlights: ['Sport Scooter EV', 'Coming Soon', 'Premium Build', 'Zero Emissions'],
    engine: { Type:'Electric Motor', Battery:'TBA', Range:'TBA', 'Top Speed':'TBA' },
    dimensions: { Status:'Coming Soon' },
    chassis: { Status:'Coming Soon' },
  },
};

const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

console.log('Seeding database…');

db.exec('DELETE FROM specs; DELETE FROM enquiries WHERE 0; DELETE FROM vehicles;');

const insertVehicle = db.prepare(`
  INSERT INTO vehicles (slug, name, category, series, image, price, engine, mileage, fuel, battery, range_idc, top_speed, is_soon, sort_order)
  VALUES (@slug, @name, @category, @series, @image, @price, @engine, @mileage, @fuel, @battery, @range_idc, @top_speed, @is_soon, @sort_order)
`);

const insertSpec = db.prepare(`
  INSERT INTO specs (slug, tagline, highlights, engine, dimensions, chassis)
  VALUES (?, ?, ?, ?, ?, ?)
`);

const tx = db.transaction(() => {
  motorcycles.forEach((b, i) => insertVehicle.run({
    slug: slugify(b.name), name: b.name, category: 'motorcycle', series: b.series,
    image: b.img, price: b.price, engine: b.engine, mileage: b.mileage, fuel: b.fuel,
    battery: null, range_idc: null, top_speed: null, is_soon: 0, sort_order: i,
  }));
  scooters.forEach((s, i) => insertVehicle.run({
    slug: slugify(s.name), name: s.name, category: 'scooter', series: null,
    image: s.img, price: s.price, engine: s.engine, mileage: s.mileage, fuel: s.fuel,
    battery: null, range_idc: null, top_speed: null, is_soon: 0, sort_order: i,
  }));
  evs.forEach((e, i) => insertVehicle.run({
    slug: slugify(e.name), name: e.name, category: 'ev', series: null,
    image: e.img, price: e.price || null, engine: null, mileage: null, fuel: null,
    battery: e.battery || null, range_idc: e.range || null, top_speed: e.topspeed || null,
    is_soon: e.soon ? 1 : 0, sort_order: i,
  }));
  for (const [slug, sp] of Object.entries(specs)) {
    insertSpec.run(
      slug, sp.tagline,
      JSON.stringify(sp.highlights),
      JSON.stringify(sp.engine),
      JSON.stringify(sp.dimensions),
      JSON.stringify(sp.chassis),
    );
  }
});
tx();

const counts = {
  vehicles: db.prepare('SELECT COUNT(*) c FROM vehicles').get().c,
  specs:    db.prepare('SELECT COUNT(*) c FROM specs').get().c,
};
console.log(`✅ Seeded: ${counts.vehicles} vehicles, ${counts.specs} specs`);
