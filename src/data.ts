export const categories = [
  { id: 1, name: "वज़ू और तहारत", englishName: "WUZU & PURITY", icon: "Droplets" },
  { id: 2, name: "मस्जिद और नमाज़", englishName: "MASJID & NAMAZ", icon: "Moon" },
  { id: 3, name: "लिबास और ज़ीनत", englishName: "CLOTHING", icon: "Shirt" },
  { id: 4, name: "घर और सफ़र", englishName: "HOME & TRAVEL", icon: "Home" },
  { id: 5, name: "अख़लाक़", englishName: "CHARACTER", icon: "Heart" },
  { id: 6, name: "जुमे का दिन", englishName: "FRIDAY", icon: "Star" },
];

export const sunnahs = [
  // Category 1
  { id: 1, categoryId: 1, title: "बिस्मिल्लाह पढ़ना", description: "वज़ू शुरू करने से पहले 'बिस्मिल्लाह' पढ़ना।", reference: "सुनन अबू दाऊद: 101" },
  { id: 2, categoryId: 1, title: "मिस्वाक करना", description: "वज़ू के साथ मिस्वाक करना।", reference: "सहीह बुखारी: 887" },
  { id: 3, categoryId: 1, title: "तीन बार धोना", description: "वज़ू में आज़ा (Body parts) को तीन-तीन बार धोना।", reference: "सहीह बुखारी: 159" },
  { id: 4, categoryId: 1, title: "उंगलियों का खिलाल करना", description: "हाथ और पैर की उंगलियों के बीच खिलाल करना।", reference: "जामिया तिरमिज़ी: 38" },
  { id: 5, categoryId: 1, title: "दाईं तरफ से शुरू करना", description: "वज़ू हमेशा दाहिनी (Right) तरफ से शुरू करना।", reference: "सहीह बुखारी: 168" },
  { id: 6, categoryId: 1, title: "वज़ू के बाद की दुआ", description: "वज़ू के बाद शहादत का कलमा पढ़ना।", reference: "सहीह मुस्लिम: 234" },
  
  // Category 2
  { id: 7, categoryId: 2, title: "अज़ान का जवाब देना", description: "मुअज़्ज़िन के अलफ़ाज़ को दोहराना।", reference: "सहीह बुखारी: 611" },
  { id: 8, categoryId: 2, title: "मस्जिद जाने की दुआ", description: "मस्जिद जाते वक़्त दुआ पढ़ना।", reference: "सहीह मुस्लिम: 763" },
  { id: 9, categoryId: 2, title: "दायां पैर पहले रखना", description: "मस्जिद में दाखिल होते वक़्त दाहिना पैर पहले अंदर रखना।", reference: "सहीह बुखारी: 426" },
  { id: 10, categoryId: 2, title: "बायां पैर पहले निकालना", description: "मस्जिद से निकलते वक़्त बायां पैर पहले बाहर निकालना।", reference: "सहीह बुखारी: 426" },
  { id: 11, categoryId: 2, title: "तहिय्यत-उल-मस्जिद", description: "मस्जिद में बैठकर 2 रकात नफ़िल पढ़ना।", reference: "सहीह बुखारी: 1163" },
  { id: 12, categoryId: 2, title: "सफ़ें सीधी करना", description: "जमात में खड़े होते वक़्त सफ़ (कतार) बिल्कुल सीधी करना।", reference: "सहीह बुखारी: 723" },
  
  // Category 3
  { id: 15, categoryId: 3, title: "सफ़ेद कपड़े पहनना", description: "सफ़ेद रंग के कपड़े पहनना पसंद करना।", reference: "जामिया तिरमिज़ी: 994" },
  { id: 16, categoryId: 3, title: "दाईं तरफ से पहनना", description: "कपड़े पहनते वक़्त दाईं आस्तीन या पैंचे से शुरुआत करना।", reference: "जामिया तिरमिज़ी: 1766" },
  { id: 17, categoryId: 3, title: "दायां जूता पहले पहनना", description: "जूता पहनते वक़्त दायां पैर पहले डालना।", reference: "सहीह बुखारी: 5855" },
  { id: 18, categoryId: 3, title: "बायां जूता पहले उतारना", description: "जूता उतारते वक़्त बायां पैर पहले निकालना।", reference: "सहीह बुखारी: 5855" },
  { id: 19, categoryId: 3, title: "इत्र लगाना", description: "खुशबू (इत्र) का इस्तेमाल करना (मर्दों के लिए)।", reference: "सहीह बुखारी: 886" },
  
  // Category 4
  { id: 20, categoryId: 4, title: "सलाम करके दाखिल होना", description: "घर में दाखिल होते वक़्त घर वालों को सलाम करना।", reference: "सुनन अबू दाऊद: 5096" },
  { id: 21, categoryId: 4, title: "बिस्मिल्लाह पढ़ना", description: "घर में दाखिल होते वक़्त बिस्मिल्लाह पढ़ना।", reference: "सहीह मुस्लिम: 2018" },
  { id: 22, categoryId: 4, title: "सुबह जल्दी सफ़र शुरू करना", description: "सफ़र के लिए दिन के शुरुआती हिस्से में निकलना।", reference: "सुनन अबू दाऊद: 2606" },
  { id: 23, categoryId: 4, title: "लौटकर नमाज़ पढ़ना", description: "सफ़र से वापस आकर मस्जिद में 2 रकात नमाज़ पढ़ना।", reference: "सहीह बुखारी: 3088" },
  
  // Category 5
  { id: 24, categoryId: 5, title: "मुस्कुराकर मिलना", description: "दूसरों से मुस्कुराते हुए मिलना (यह सदक़ा है)।", reference: "जामिया तिरमिज़ी: 1956" },
  { id: 25, categoryId: 5, title: "सलाम में पहल करना", description: "दूसरों को पहले सलाम करने की कोशिश करना।", reference: "सुनन अबू दाऊद: 5197" },
  { id: 26, categoryId: 5, title: "गुस्सा पी जाना", description: "गुस्से के वक़्त खुद पर क़ाबू रखना।", reference: "सहीह बुखारी: 6114" },
  { id: 27, categoryId: 5, title: "बीमार की इयादत", description: "बीमार का हाल-चाल पूछने जाना।", reference: "सहीह बुखारी: 5649" },
  { id: 28, categoryId: 5, title: "छींकने पर अल्हम्दुलिल्लाह", description: "छींक आने पर 'अल्हम्दुलिल्लाह' कहना।", reference: "सहीह बुखारी: 6224" },
  
  // Category 6
  { id: 37, categoryId: 6, title: "ग़ुस्ल करना", description: "जुमे की नमाज़ के लिए ग़ुस्ल करना।", reference: "सहीह बुखारी: 877" },
  { id: 38, categoryId: 6, title: "साफ़ कपड़े पहनना", description: "जुमे के दिन अपने बेहतरीन और साफ़ कपड़े पहनना।", reference: "सुनन अबू दाऊद: 347" },
  { id: 39, categoryId: 6, title: "सूरह कहफ़ पढ़ना", description: "जुमे के दिन सूरह अल-कहफ़ की तिलावत करना।", reference: "सुनन अल-कुबरा: 5856" },
];
