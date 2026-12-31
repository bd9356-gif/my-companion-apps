// Recipes opened from Facebook posts (GA4, Sep–Dec 31 2026): the first 8 characters of each
// recipe's id, as in its short link recipe.mycompanionapps.com/r/<code> (share-page visits too).
// Used only by /admin's sharing review list, so Bill can keep these links working.
// Read-only snapshot — 164 codes; supabase/review_facebook_recipes.sql has the same list.

export const FACEBOOK_RECIPE_CODES = new Set<string>([
  'f3878498', 'c9a4315d', 'f61a4671', 'a4c7ada8', 'e41bc88a', 'ec86dbfb', '80820b25', '927653d1',
  '9e089a82', '0d86453c', 'e1fda804', '43a3ad4b', '4d3d27b0', '538283bf', '550c7791', '97a7676b',
  '98a74efc', '9e43f53e', 'ba381459', 'c613cacc', '1f9d5243', '2ff475a0', '61073405', '724751e9',
  'a6966eaa', 'c22fa774', 'ed058d57', '0bb5e7db', '2e01ff4e', '31681398', '50fb654e', '63e54356',
  'a13faf41', 'a820a7dc', 'd16128f4', 'e433fe48', 'e6e5893f', '22bc1c50', '2dcdbca9', '4f83f18d',
  '86e881ae', 'b2c883c3', 'e49739af', '063150e5', '3af3356a', '8bdf8766', 'b25af257', 'bd38c259',
  'cabf41fe', 'd6a6cad4', 'e41845eb', 'd16f1e5e', '2b706b3e', 'a2d999b8', 'ac7fc26b', '17eb7109',
  '44cb4803', 'dad6cd06', '8a3ef829', '0245a011', 'c9420f25', 'e8b1a60f', 'e959acfc', '07a5cd64',
  '0c9e39f2', '46d35fdc', '6bb385d1', 'a5dfd348', '0258fd0c', '825b5043', '0cf415ad', '6cbb5688',
  '9ca38323', 'b90ea633', 'cf1e3d8d', 'e9a3ccf1', '528a70d7', '6891f31c', '693d2e81', '8aa883a1',
  'b8acf06b', 'faa81530', '0258c0af', '0c0dc2b9', '1577d5cd', '3927f0fd', '69c7c314', '926fa5b6',
  '9e9f5e65', 'a289767f', 'a3d8d3ce', 'c3aa95bb', 'd177573b', 'db981648', '2ce6de1f', '33a4ca04',
  '42fda13a', '6db7f78f', '7de1982a', 'a2eedd29', 'b666d551', 'c292f60b', 'd2cc2b8a', 'dab884c9',
  'e7aedf32', 'f53af4c3', 'fab8e420', 'ff32aa3e', '0c04480c', '195860e4', '40b0fb96', '4e3b8ebf',
  '59795bb5', '5ecf3f15', '6ad9d0aa', '6ee9471b', '87e77a9c', '8c3bda0d', '96a1a0a7', '9ef6a639',
  'a96296b9', 'adc7b56b', 'b50487e4', 'cd521980', 'e840922c', 'ec4fb69a', '2f79d074', '47be6921',
  '51f84a6a', '8654a53c', '89dcb411', 'b49cfafa', 'e38e8149', '06605ec8', '0edbae0c', '25a92438',
  '26f9d017', '2d405467', '7199e2a9', '7d1aab6e', '9125c52e', 'cbbebfa4', 'd27936ba', 'd7110c73',
  'e1acee2c', 'e21fc39e', 'f89a3efd', 'fb5da2a4', '196d071f', '1c7c8a5c', '2268f362', '292ee293',
  '38a2fce3', '3cf53037', '47953a04', '4e44cb58', '7982651e', '7de41474', '9a823d65', 'a0456ce5',
  'a5a81e17', 'c98605d7', 'f7e1ec02', 'f94262b2',
])

export const fromFacebook = (id: string) => FACEBOOK_RECIPE_CODES.has(String(id).toLowerCase().slice(0, 8))
