// Product facts, taken from APEX_Product_Documentation.docx.
export const features = [
  { icon: 'scan', title: 'AI Detection', text: 'A pretrained model identifies monkeys through the camera.' },
  { icon: 'sound', title: 'Automatic Sound', text: 'Plays your configured sound when a monkey is detected.' },
  { icon: 'sun', title: 'Solar Powered', text: 'A solar panel supplies power to the device.' },
  { icon: 'camera', title: 'Live Camera', text: 'Watch your field from your phone.' },
  { icon: 'phone', title: 'Mobile App', text: 'Control and check the device from anywhere it is connected.' },
  { icon: 'music', title: 'Custom Sounds', text: 'Choose and change the sounds the device plays.' },
] as const;

export const steps = [
  { icon: 'camera', title: 'Detect', text: 'The camera monitors the field.' },
  { icon: 'brain', title: 'Recognise', text: 'The AI model identifies monkeys.' },
  { icon: 'sound', title: 'Deter', text: 'The configured sound plays automatically.' },
  { icon: 'phone', title: 'Monitor', text: 'Check and control it in the mobile app.' },
] as const;

export const appFeatures = [
  { icon: 'camera', title: 'Live Camera View' },
  { icon: 'bell', title: 'Detection Notifications' },
  { icon: 'history', title: 'Detection History' },
  { icon: 'sound', title: 'Siren Control' },
  { icon: 'music', title: 'Sound Configuration' },
  { icon: 'signal', title: 'Device Status' },
] as const;

export const faqs = [
  { q: 'Does APEX need internet?', a: 'Yes. Internet is needed for detection and the online features. APEX connects through a SIM card or Wi-Fi.' },
  { q: 'Can I turn the siren on without the app?', a: 'Yes. Call the device’s SIM number to activate the siren manually.' },
  { q: 'How is it powered?', a: 'By solar power, through the panel mounted on the device.' },
  { q: 'Can I change the sounds?', a: 'Yes. Sounds can be selected and changed in the mobile app.' },
  { q: 'Does it only work automatically?', a: 'No. It reacts on its own when it detects a monkey, and you can also start the siren by app or phone call.' },
  { q: 'Can I see my field when I am away?', a: 'Yes. The mobile app shows the live camera view while the device is connected.' },
  { q: 'Can I see what happened earlier?', a: 'Yes. The app keeps a detection history.' },
  { q: 'Who is it for?', a: 'Farmers, large farms, cooperatives, government organisations, agricultural projects, owners of affected outdoor spaces, and resellers.' },
];

export const audiences = [
  { id: 'farmers', title: 'Individual farmers', text: 'Protecting the crops on your own land.' },
  { id: 'farms', title: 'Large farms and agricultural businesses', text: 'Watching fields remotely from one app.' },
  { id: 'cooperatives', title: 'Cooperatives and agricultural projects', text: 'Shared fields and agricultural programmes.' },
  { id: 'government', title: 'Government organisations', text: 'Protecting outdoor spaces affected by monkeys.' },
  { id: 'resellers', title: 'Distributors and resellers', text: 'Offering APEX in your area.' },
] as const;

// Fill in a value to show it on the contact page. Blank ones are left out.
export const contactDetails = [
  { kind: 'phone', label: 'Phone', value: '' },
  { kind: 'email', label: 'Email', value: '' },
  { kind: 'address', label: 'Address', value: '' },
];
