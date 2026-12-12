const base='https://www.casagrand.co.in/residential-projects/'
export default [
 ['Casagrand Orchards II','Kannampalayam','Villa',161,'₹1.61 Cr onwards','3','115 homes · 9.52 acres'],
 ['Casagrand Ascentia','Saravanampatti','Apartment',117,'₹1.17–1.32 Cr','3','238 homes · 4 acres'],
 ['Radiance Splendour','Vedapatti','Villa',96.81,'₹96.81 L–1.43 Cr','3 / 3.5','63 homes · 4 acres · 2,105–3,105 sq ft · Approx. ₹4,600/sq ft'],
 ['Casagrand Colosseum','Avarampalayam','Villa',647,'₹6.47–6.65 Cr','4','48 homes · 2.6 acres'],
 ['Casagrand Celest','Sulur','Apartment',78,'₹78–80 L','3','223 homes · 2.66 acres'],
 ['Casagrand Blossoms','Poondi, Tiruppur','Villa',184,'₹1.84–1.92 Cr','4','113 homes · 8.4 acres']
].map(([name,location,type,min,price,bhk,size],i)=>({
 name,location,type,min,price,bhk,size,img:'/'+(i+1)+'.jpg',
 developer:i===2?'Radiance Realty':'Casagrand',
 phone:i===2?'+91 422 2474848':'+91 99629 44444',
 status:i===2?'Ready to move':'Ongoing',
 url:i===2?'https://housing.com/buy-radiance-splendour-by-radiance-realty-developers-india-ltd-in-nambialaganpalayam-coimbatore-pid-126690':base+(type==='Villa'?'villas':'apartments')+'-in-coimbatore/'
}))
