/* ===== Edit this file to configure the site ===== */
const CFG={
  firebase:null,   // paste the Firebase web config object here. While null the site runs in demo mode (browser storage only).
  yocoLink:'',     // the client's Yoco payment link, e.g. 'https://pay.yoco.com/...'
  whatsapp:'27646534194',  // WhatsApp number, international format, no +
  tiktok:'https://www.tiktok.com/@mmapitjeng',
  instagram:'https://www.instagram.com/mma_pitjeng/',
  channels:['Website','WhatsApp','TikTok','Phone call','Walk-in','Unknown / Other'],
  statuses:['New','Confirmed','Packed','Out for delivery','Delivered','Cancelled'],
  /* Products shown in the shop. price:null shows "Ask for the price". ws = distributor (wholesale) price.
     Once Firebase is live, a "products" collection in Firestore overrides this list. */
  products:[
    {id:'p250',name:"Mma Pitjeng's Chilli 250ml",price:100,ws:79,img:'assets/img/poster-250.jpg',desc:'Homemade with fresh garden ingredients. The everyday bottle.'},
    {id:'p500',name:"Mma Pitjeng's Chilli 500ml",price:180,img:'assets/img/poster-500.jpg',desc:'The big bottle for big families and big braais.'},
    {id:'pbold',name:'Bold 125ml',price:null,img:'assets/img/bold-125.jpg',fit:'ct',tag:'Christmas Edition',desc:'Original hot blend. Small batch.'},
    {id:'pfear',name:'Fearless 125ml',price:null,img:'assets/img/fearless-125.jpg',fit:'ct',tag:'Christmas Edition',desc:'Habanero blend. Small batch.'}
  ]
};
