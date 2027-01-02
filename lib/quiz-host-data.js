// Optional quiz "host" characters, keyed by quiz slug. When a quiz
// has an entry here, components/reading-quiz.jsx shows the host's
// welcome (picture + voice) when the quiz opens, plays the host
// reading each word aloud after the learner checks it, and shows a
// thank-you (picture + voice) on the results screen. Quizzes without
// an entry behave exactly as before. The media lives in Sanity
// (uploaded assets), so these are CDN URLs, not repo files.
export const quizHosts = {
  "can-you-read-these-5-japanese-words-vocabulary-set-2": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/2110ad86534cc73f9b765c3183a3c925e4879257.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 Hari taught me words with just the vowels and the K-row — let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/f2ce76f088ef9d125e64abbcef9d9e9849c75f2b.mp3",
    thanksText:
      "Arigatou! You finished the Set 2 quiz 🎉 Matane — see you in the next lesson!",
    wordAudio: {
      かお: "https://cdn.sanity.io/files/ebw9h979/production/7409b401556ea97f3e8a3abe6ccd693d0a13bddf.mp3",
      こえ: "https://cdn.sanity.io/files/ebw9h979/production/3c8c9534b343d63afc1d040717a0ae90d1072c45.mp3",
      あき: "https://cdn.sanity.io/files/ebw9h979/production/c11120a7ebeddd31edd88dc090cf8f4237f84afe.mp3",
      いけ: "https://cdn.sanity.io/files/ebw9h979/production/d997879718dca9d0b0c300e3183e33d12c4cc4bf.mp3",
      あか: "https://cdn.sanity.io/files/ebw9h979/production/c175fe5cc90b2e92952202f7b0ef0a677e77f31c.mp3",
      あい: "https://cdn.sanity.io/files/ebw9h979/production/a38d79cb33c1fa13d7ca2644f2b4eb20690299f0.mp3",
      ここ: "https://cdn.sanity.io/files/ebw9h979/production/05cdf479a2b6b4aa713243040556cfbe7c79314a.mp3",
      あおい: "https://cdn.sanity.io/files/ebw9h979/production/1e99462612ad491bcd9501e681f8b846a9315f5c.mp3",
      えき: "https://cdn.sanity.io/files/ebw9h979/production/f6a241fe6cc6f62bcdfa556effde7c9bdef2a41f.mp3",
      かさ: "https://cdn.sanity.io/files/ebw9h979/production/21ccef0226f65ecbb3e646b8bf6e32ccdb2d76e3.mp3",
      いえ: "https://cdn.sanity.io/files/ebw9h979/production/53433e216d4fd45bcf2f26517963627bae8949d2.mp3",
      うえ: "https://cdn.sanity.io/files/ebw9h979/production/65f3cb776bbb762e7817ce45cecdff83a6042500.mp3",
      いか: "https://cdn.sanity.io/files/ebw9h979/production/8dd130d0f7fab4484040f9f655178e6f5b630cf9.mp3",
      かい: "https://cdn.sanity.io/files/ebw9h979/production/972aea234f840ef0c2c1aebeb9e5f2caf105fc2a.mp3",
      くうき: "https://cdn.sanity.io/files/ebw9h979/production/5a9c705732bee1d4cad43ae99a339ebb66def293.mp3"
    }
  },
  "learn-the-s-row-hiragana-lesson-3": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/262ab3bb9565f5d8b795b8601e2bb32dcf137d5b.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 I just learned the S-row with Hari — let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/35e0f9760a3284b7d1168fc027126ae02b412b62.mp3",
    thanksText:
      "Arigatou! You finished the Lesson 3 quiz 🎉 Matane — see you in the next lesson!",
    wordAudio: {
      あさ: "https://cdn.sanity.io/files/ebw9h979/production/6213bb2fe2999f8188517617f42bfe4dd05a2569.mp3",
      すし: "https://cdn.sanity.io/files/ebw9h979/production/3fc33b0bbad8bf8a653243681438f9fc8ea79edd.mp3",
      いす: "https://cdn.sanity.io/files/ebw9h979/production/79b42d3ebf7068e981e7ccb121db313a89b65934.mp3",
      さけ: "https://cdn.sanity.io/files/ebw9h979/production/2ded1435a1253ccf1a673a601f91856ef6f6621a.mp3",
      せき: "https://cdn.sanity.io/files/ebw9h979/production/6a9be8071e1d49a2b239956d23c85c9e983cf39e.mp3",
      うし: "https://cdn.sanity.io/files/ebw9h979/production/491c1fb0fde037449eb01e792b741299e245f8a3.mp3",
      しか: "https://cdn.sanity.io/files/ebw9h979/production/74da2e90ebdb300a0e48fc54154eec5cc9088589.mp3",
      しお: "https://cdn.sanity.io/files/ebw9h979/production/c98eaac65da0ebe8d54d3ab96d8836565de4a22f.mp3",
      せかい: "https://cdn.sanity.io/files/ebw9h979/production/1d091070f4af9db32e62910ee515bc33d345c08a.mp3",
      あそこ: "https://cdn.sanity.io/files/ebw9h979/production/254c3d55f0b134129f917ece8e3c75a0ac273eee.mp3",
      うそ: "https://cdn.sanity.io/files/ebw9h979/production/499e60fa8618410b85dc94b184d766c6f03b7d74.mp3",
      すき: "https://cdn.sanity.io/files/ebw9h979/production/73228c84354d98453d71527767e6c4ba1b1834c1.mp3",
      おかし: "https://cdn.sanity.io/files/ebw9h979/production/7f76f171a094eae6152dc471bab51799057b73d7.mp3",
      かき: "https://cdn.sanity.io/files/ebw9h979/production/08e757674c8efdbbfd3d25f6432b9826b3141fbf.mp3",
      けさ: "https://cdn.sanity.io/files/ebw9h979/production/ce75b85f595496f108e587f6aa1f20b96f5907e9.mp3",
      すいか: "https://cdn.sanity.io/files/ebw9h979/production/ddde8586284b5ea375027bab7e72eb583f5eff1e.mp3"
    }
  },
  "full-test-15-words-vowels-k-s": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/62d3d57a1e693e24e0c8809015e606ab9d76b2ff.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 The FULL test — ooh, brave! Fifteen words, vowels plus K and S rows. We've got this!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/01cec24124b0a0b5eb76ea86af9a0607632fe7bc.mp3",
    thanksText:
      "Arigatou! You finished the Full Test 🎉 Matane — see you in the next lesson!",
    wordAudio: {
      かお: "https://cdn.sanity.io/files/ebw9h979/production/7409b401556ea97f3e8a3abe6ccd693d0a13bddf.mp3",
      あき: "https://cdn.sanity.io/files/ebw9h979/production/c11120a7ebeddd31edd88dc090cf8f4237f84afe.mp3",
      えき: "https://cdn.sanity.io/files/ebw9h979/production/f6a241fe6cc6f62bcdfa556effde7c9bdef2a41f.mp3",
      あおい: "https://cdn.sanity.io/files/ebw9h979/production/1e99462612ad491bcd9501e681f8b846a9315f5c.mp3",
      くうき: "https://cdn.sanity.io/files/ebw9h979/production/5a9c705732bee1d4cad43ae99a339ebb66def293.mp3",
      すし: "https://cdn.sanity.io/files/ebw9h979/production/3fc33b0bbad8bf8a653243681438f9fc8ea79edd.mp3",
      さけ: "https://cdn.sanity.io/files/ebw9h979/production/2ded1435a1253ccf1a673a601f91856ef6f6621a.mp3",
      せき: "https://cdn.sanity.io/files/ebw9h979/production/6a9be8071e1d49a2b239956d23c85c9e983cf39e.mp3",
      すいか: "https://cdn.sanity.io/files/ebw9h979/production/ddde8586284b5ea375027bab7e72eb583f5eff1e.mp3",
      せかい: "https://cdn.sanity.io/files/ebw9h979/production/1d091070f4af9db32e62910ee515bc33d345c08a.mp3",
      あい: "https://cdn.sanity.io/files/ebw9h979/production/a38d79cb33c1fa13d7ca2644f2b4eb20690299f0.mp3",
      かさ: "https://cdn.sanity.io/files/ebw9h979/production/21ccef0226f65ecbb3e646b8bf6e32ccdb2d76e3.mp3",
      おかし: "https://cdn.sanity.io/files/ebw9h979/production/7f76f171a094eae6152dc471bab51799057b73d7.mp3",
      かき: "https://cdn.sanity.io/files/ebw9h979/production/08e757674c8efdbbfd3d25f6432b9826b3141fbf.mp3",
      うし: "https://cdn.sanity.io/files/ebw9h979/production/491c1fb0fde037449eb01e792b741299e245f8a3.mp3"
    }
  },
  "can-you-read-these-5-japanese-words-vocabulary-set-3": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/c8cbc885926cfab7215e1ceabc53e7b37c8d1bb2.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 Hari taught me these words from the vowels, K-row and S-row — let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/50396bf76ed1fde8cf4cb1e8b4ee7bcbef9205e8.mp3",
    thanksText:
      "Arigatou! You finished the Set 3 quiz 🎉 Matane — see you in the next lesson!",
    wordAudio: {
      あす: "https://cdn.sanity.io/files/ebw9h979/production/b2e41123bc358eeb48040c435b57451bf89c083e.mp3",
      きく: "https://cdn.sanity.io/files/ebw9h979/production/fcaace9aa7ab25ea1bd3c07de77c34c4756754f8.mp3",
      くさ: "https://cdn.sanity.io/files/ebw9h979/production/0de5431b5623916f9903bdfb3ca2a5a4bf36a952.mp3",
      いし: "https://cdn.sanity.io/files/ebw9h979/production/0e7b3770eaf7899f48cb91cdb9dcecf612e1477f.mp3",
      さく: "https://cdn.sanity.io/files/ebw9h979/production/a124614a3cacf9371ba5221f6ef5633f168ce28f.mp3",
      うすい: "https://cdn.sanity.io/files/ebw9h979/production/029a5e1cccba208ad98b698e78871922812ad6a2.mp3",
      あしか: "https://cdn.sanity.io/files/ebw9h979/production/c14352db493718ba36fb853cd9ed03c0388b87ee.mp3",
      しかく: "https://cdn.sanity.io/files/ebw9h979/production/dbb2ac1be85ab12c88a1db70d23d40e6a0f5fb41.mp3",
      あせ: "https://cdn.sanity.io/files/ebw9h979/production/ce6e00a97f9258986f040e517bce659acedd7a0a.mp3",
      かく: "https://cdn.sanity.io/files/ebw9h979/production/243ad32e43c46a34e22de080f55c08e6bd606852.mp3",
      あかい: "https://cdn.sanity.io/files/ebw9h979/production/f3061c6f096d0a81842eb66d1d6d1f0702750735.mp3",
      あう: "https://cdn.sanity.io/files/ebw9h979/production/eba987356edbfd7b8a751755b711e33f45a15f9c.mp3",
      こい: "https://cdn.sanity.io/files/ebw9h979/production/57576b07c58249cc86c01ddaef940e7170107899.mp3",
      あさい: "https://cdn.sanity.io/files/ebw9h979/production/77bb05630d33d88095f13d64c3c8cf86d9ed16b2.mp3",
      いき: "https://cdn.sanity.io/files/ebw9h979/production/94eee52c1dc2cc48e7e596100511cfc83b07d5bc.mp3"
    }
  },
  "learn-the-t-row-hiragana-lesson-4": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/605ac13e499a4c6443c5b8978350af86524837e4.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 I just learned the T-row with Hari — let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/1e0cb3638dd5a0515390f59c2e5fdcf900d6a15f.mp3",
    thanksText:
      "Arigatou! You finished the Lesson 4 quiz 🎉 Matane — see you in the next lesson!",
    wordAudio: {
      たこ: "https://cdn.sanity.io/files/ebw9h979/production/432479097c32744cdf5718040ba70b9edbfacbfe.mp3",
      とけい: "https://cdn.sanity.io/files/ebw9h979/production/c6031af1d86665eae38ec728f0432110aa7279ad.mp3",
      あした: "https://cdn.sanity.io/files/ebw9h979/production/ac81099be426ef86ccbbac0a20014ffc7cdd6587.mp3",
      すてき: "https://cdn.sanity.io/files/ebw9h979/production/cadbf6ffbfee7ecbf8f5c84ce3ac6189cd25a69b.mp3",
      とき: "https://cdn.sanity.io/files/ebw9h979/production/a26a6d9a71d489fd2949bad3b07cdd128850be5d.mp3",
      ちいさい: "https://cdn.sanity.io/files/ebw9h979/production/654f8fcb167c2910ac4729a47db08e7672debbd0.mp3",
      てつ: "https://cdn.sanity.io/files/ebw9h979/production/0cb8b1b869da9670f75df41c908bc75fa8faaedd.mp3",
      あつい: "https://cdn.sanity.io/files/ebw9h979/production/2f6472edffa30b6891f9c481f9b31fc9cacf95cd.mp3",
      おいしい: "https://cdn.sanity.io/files/ebw9h979/production/bb92c37629238456e81e8e52bc5dfb947faac138.mp3",
      たかい: "https://cdn.sanity.io/files/ebw9h979/production/308e175342907897021552231b1ec0b51be26443.mp3",
      さとう: "https://cdn.sanity.io/files/ebw9h979/production/f6f827079eaf54453e4e771e8be91c6abfe38ff5.mp3",
      つくえ: "https://cdn.sanity.io/files/ebw9h979/production/aa2c14c32a7575edfd7f9ddcdab84c229fc01651.mp3",
      こと: "https://cdn.sanity.io/files/ebw9h979/production/6cf725f992940b2a32f178e3e01a0be699eab84e.mp3",
      おおきい: "https://cdn.sanity.io/files/ebw9h979/production/a741f62b3606ceb75350997435c3b48ee77435c2.mp3",
      そと: "https://cdn.sanity.io/files/ebw9h979/production/fa234f054307e5752360e618ceff3d38ee433d41.mp3",
      うた: "https://cdn.sanity.io/files/ebw9h979/production/e0a13612c50af51b7dd6740e244b4fc6af358311.mp3"
    }
  },
  "can-you-read-these-5-japanese-words-vocabulary-set-4": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/f6d2cfb6f24f6921b5cb5438d8fab9534e238fcb.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 Twenty words this time — vowels plus K, S and T rows! Let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/ebe8fc40561333caeb839b2e2f0251b97abbe2d5.mp3",
    thanksText:
      "Arigatou! You finished the Set 4 quiz 🎉 Matane — see you in the next lesson!",
    wordAudio: {
      あさ: "https://cdn.sanity.io/files/ebw9h979/production/6213bb2fe2999f8188517617f42bfe4dd05a2569.mp3",
      つき: "https://cdn.sanity.io/files/ebw9h979/production/2b1fe4fd3d4556edcb2cc931eeb780a9e330c3af.mp3",
      すき: "https://cdn.sanity.io/files/ebw9h979/production/73228c84354d98453d71527767e6c4ba1b1834c1.mp3",
      いす: "https://cdn.sanity.io/files/ebw9h979/production/79b42d3ebf7068e981e7ccb121db313a89b65934.mp3",
      くち: "https://cdn.sanity.io/files/ebw9h979/production/287d5ff20df9f2bb847a5b2f96266d1a75aeedc0.mp3",
      あし: "https://cdn.sanity.io/files/ebw9h979/production/82cfd8ab063a73b64d682ba9e93d3c4ada076200.mp3",
      くつ: "https://cdn.sanity.io/files/ebw9h979/production/0e86c56745fe5a53e2462e37e50b97c281fad502.mp3",
      さか: "https://cdn.sanity.io/files/ebw9h979/production/ef2c51613657ebfabd8b8c4e76f68c47572bd701.mp3",
      いと: "https://cdn.sanity.io/files/ebw9h979/production/aa2b9c705325d1878d17b040b27ecf9ffc974114.mp3",
      おと: "https://cdn.sanity.io/files/ebw9h979/production/a9720bd0b79290ca98e16c57dd18f8b771db567f.mp3",
      あと: "https://cdn.sanity.io/files/ebw9h979/production/684eaa9edd783adfa3dbe69a42029ad462e711c9.mp3",
      とし: "https://cdn.sanity.io/files/ebw9h979/production/af9c76a1c1e14a6ff47427c2733300743af7ed2c.mp3",
      たつ: "https://cdn.sanity.io/files/ebw9h979/production/c180d1bcdab0cb25663eee40a0bfc7ace3c5f3c6.mp3",
      すこし: "https://cdn.sanity.io/files/ebw9h979/production/fa5176c9aabf3d4103771de0c20393b9c9603c3b.mp3",
      あたたかい: "https://cdn.sanity.io/files/ebw9h979/production/16d4fe4fe3ee713bb97a596775f97e9d909a1e0c.mp3",
      しお: "https://cdn.sanity.io/files/ebw9h979/production/c98eaac65da0ebe8d54d3ab96d8836565de4a22f.mp3",
      かた: "https://cdn.sanity.io/files/ebw9h979/production/40b19eb3105d4181a38fa70afbe02ccb84a6fd0a.mp3",
      つち: "https://cdn.sanity.io/files/ebw9h979/production/27b19d9d2497f4472e5a82b1ff0f774d6074fa81.mp3",
      そこ: "https://cdn.sanity.io/files/ebw9h979/production/0a430d53ca96b0012512312091d0eb2496923d25.mp3",
      たこ: "https://cdn.sanity.io/files/ebw9h979/production/432479097c32744cdf5718040ba70b9edbfacbfe.mp3"
    }
  },
  "learn-the-n-row-hiragana-lesson-5": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/4e2f429596459ef2afaee27d6b47ad68bace6aaa.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 I just learned the N-row with Hari — let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/b1ee183e896f7a6ea9e4a4eb15b21c1e56f71a69.mp3",
    thanksText:
      "Arigatou! You finished the Lesson 5 quiz 🎉 Matane — see you in the next lesson!",
    wordAudio: {
      なに: "https://cdn.sanity.io/files/ebw9h979/production/b8e7b04032782236329327b37b92ac04b87cd674.mp3",
      いぬ: "https://cdn.sanity.io/files/ebw9h979/production/34e46f83d5e2b8203c0cbbeaf5f3c8da3420ab6f.mp3",
      ねこ: "https://cdn.sanity.io/files/ebw9h979/production/e163c89c9c13585348db208f630d5f361e9e6cf3.mp3",
      にく: "https://cdn.sanity.io/files/ebw9h979/production/467ae546bb8c5ea17659e682a3e432345b4b1321.mp3",
      なつ: "https://cdn.sanity.io/files/ebw9h979/production/98d39f8e9736bb2ef11f361ed1422b8e458271d8.mp3",
      あね: "https://cdn.sanity.io/files/ebw9h979/production/cc67c8a237e0c0e24a9cf8b9577d024ea0da2d14.mp3",
      あに: "https://cdn.sanity.io/files/ebw9h979/production/de44d63a1b13c243f14b4cc826cc7b5ae996543e.mp3",
      きのこ: "https://cdn.sanity.io/files/ebw9h979/production/ad676388bbbeae4b945fac85297333dc7a49b522.mp3",
      さかな: "https://cdn.sanity.io/files/ebw9h979/production/e84be78a68900648acf500f736729df40a491019.mp3",
      おかね: "https://cdn.sanity.io/files/ebw9h979/production/042be74fb872573f50192b763a4d60240f6a13dc.mp3",
      なか: "https://cdn.sanity.io/files/ebw9h979/production/c0509fef1447511da4881bfc630df81efa248aba.mp3",
      たぬき: "https://cdn.sanity.io/files/ebw9h979/production/a589daa9fa1534a43bb76a948d4fecfd18ad292a.mp3",
      きつね: "https://cdn.sanity.io/files/ebw9h979/production/b469220a6588f772fd641323e4e0e42b76a734c4.mp3",
      なす: "https://cdn.sanity.io/files/ebw9h979/production/bc9c6a52fd7b5dc4b55f9ea8900eb4f66fbbcca3.mp3",
      かに: "https://cdn.sanity.io/files/ebw9h979/production/961263a3b8866a83ccb019f9bf6e7e9c8d3d32fb.mp3"
    }
  },
  "can-you-read-these-5-japanese-words-vocabulary-set-5": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/29c57d272149c998b229d88e690483c2a640a44c.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 Hari taught me these words from the vowels and K, S, T, N rows — let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/a77620c81c1b69bedba4d27d98caa6469704b0bd.mp3",
    thanksText:
      "Arigatou! You finished the Set 5 quiz 🎉 Matane — see you in the next lesson!",
    wordAudio: {
      きのう: "https://cdn.sanity.io/files/ebw9h979/production/f359b25009f9e91ed6f1656a6a1023b867a91586.mp3",
      きせつ: "https://cdn.sanity.io/files/ebw9h979/production/bfa039ac6421148770c762aa155f5330a212ef8a.mp3",
      すな: "https://cdn.sanity.io/files/ebw9h979/production/445a105d88b51786ce497cd00c094ad2c6553baa.mp3",
      かたな: "https://cdn.sanity.io/files/ebw9h979/production/102f30f2f47bd4f5c07df3a627555cfb0704fddf.mp3",
      おに: "https://cdn.sanity.io/files/ebw9h979/production/35f756b7a43800d23061a4c65edaa00c1336501a.mp3",
      うた: "https://cdn.sanity.io/files/ebw9h979/production/e0a13612c50af51b7dd6740e244b4fc6af358311.mp3",
      いく: "https://cdn.sanity.io/files/ebw9h979/production/b86c9ffcedd1b4aee889c645e85d14f79cb3d643.mp3",
      たのしい: "https://cdn.sanity.io/files/ebw9h979/production/a33486a517d2ef8f56813d9aa01144c2cd07ddc8.mp3",
      おいしい: "https://cdn.sanity.io/files/ebw9h979/production/bb92c37629238456e81e8e52bc5dfb947faac138.mp3",
      おおきい: "https://cdn.sanity.io/files/ebw9h979/production/a741f62b3606ceb75350997435c3b48ee77435c2.mp3",
      あつい: "https://cdn.sanity.io/files/ebw9h979/production/2f6472edffa30b6891f9c481f9b31fc9cacf95cd.mp3",
      かう: "https://cdn.sanity.io/files/ebw9h979/production/5264c236c15a65e3ab36daaf43b57791376e3634.mp3",
      あく: "https://cdn.sanity.io/files/ebw9h979/production/b233d454a1fe8d47cac8a703178e910c14949547.mp3",
      つく: "https://cdn.sanity.io/files/ebw9h979/production/b8b2f4ec1877ed519198a8202e740b0f3bc4b917.mp3",
      かえす: "https://cdn.sanity.io/files/ebw9h979/production/7ec628f89ecd33b27e43706a9f421253fb6d40bd.mp3"
    }
  },
  "learn-the-h-row-hiragana-lesson-6": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/66daefa05652caf256a8b4936ad6231f5d0eba0b.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 I just learned the H-row with Hari — let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/7ae073a35cbfa56d337cfa5562501897b9a1e09c.mp3",
    thanksText:
      "Arigatou! You finished the Lesson 6 quiz 🎉 Matane — see you in the next lesson!",
    wordAudio: {
      はな: "https://cdn.sanity.io/files/ebw9h979/production/891106eb75a0c83564338f826fce6022ed0ac3ac.mp3",
      ほし: "https://cdn.sanity.io/files/ebw9h979/production/965aa85bef196634e04acaad60a07e2bc94205c4.mp3",
      ふね: "https://cdn.sanity.io/files/ebw9h979/production/b944892c04e9097d2043d64c45bd961cdae675e2.mp3",
      はし: "https://cdn.sanity.io/files/ebw9h979/production/2ca6f18e5673fafebdddece434881f8a8d9cce48.mp3",
      はこ: "https://cdn.sanity.io/files/ebw9h979/production/84ea5962d4761f598f850ea572f0570744da15ac.mp3",
      はは: "https://cdn.sanity.io/files/ebw9h979/production/6348d23944c4b2e7e46fc858455e9de984230bca.mp3",
      ひふ: "https://cdn.sanity.io/files/ebw9h979/production/f2ac8838c0d538c974b54ecfeacc2c1f352102e6.mp3",
      ふたつ: "https://cdn.sanity.io/files/ebw9h979/production/b94de23ff299927c9540c92af1674bc5106ae545.mp3",
      ふく: "https://cdn.sanity.io/files/ebw9h979/production/7154c1a4f9b02b226e38dafa97ba2ed455311e1f.mp3",
      はなし: "https://cdn.sanity.io/files/ebw9h979/production/5ede46492138325fa7495779620b58245bb317a4.mp3",
      はたけ: "https://cdn.sanity.io/files/ebw9h979/production/5ccba4c1a82bcda5a473f057177edfd99ba5dc66.mp3",
      ほしい: "https://cdn.sanity.io/files/ebw9h979/production/350540cf151be6f28da43978ff46dada92756f14.mp3",
      ふとい: "https://cdn.sanity.io/files/ebw9h979/production/25618c7e66b8ca4bb85b9fe997fbbc88d7741c5c.mp3",
      ほそい: "https://cdn.sanity.io/files/ebw9h979/production/bf9bf3454b731f60af8bc593114442c4abea641e.mp3",
      ひくい: "https://cdn.sanity.io/files/ebw9h979/production/554c315f45ace0fda1861245477bff29375f2c43.mp3"
    }
  },
  "can-you-read-these-5-japanese-words-vocabulary-set-6": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/4341f72de7367cb5a2656121e93b3e88ee057c4f.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 I just learned these words with Hari — let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/50de57c4b5914f6a4a1dbcf3c30fb746c251f75c.mp3",
    thanksText:
      "Arigatou! You finished the Set 6 quiz 🎉 Matane — see you in the next lesson!",
    // The host reading each word, keyed by the kana word exactly as
    // it appears in the quiz items. Played only AFTER the learner
    // checks the word — never before (it is a reading test).
    wordAudio: {
      はと: "https://cdn.sanity.io/files/ebw9h979/production/7d4f1647f2e199b4005fe6256244ed4e383a418e.mp3",
      ひな: "https://cdn.sanity.io/files/ebw9h979/production/f0888a96f7683c94ded7388e2f6b40e9ee2f5269.mp3",
      たけ: "https://cdn.sanity.io/files/ebw9h979/production/c5412da207e0026db58cd2a55f765eea49a11fff.mp3",
      くつした:
        "https://cdn.sanity.io/files/ebw9h979/production/691f9d982e0e9c67eca701a3a643cbab060a0f88.mp3",
      せなか:
        "https://cdn.sanity.io/files/ebw9h979/production/8e3ee96010893f5bc2646352b109291973a848cd.mp3",
      はち: "https://cdn.sanity.io/files/ebw9h979/production/1873ff5e803f225664e3adbbaae6265cb9e018a9.mp3",
      たね: "https://cdn.sanity.io/files/ebw9h979/production/1fc4c57909eb2065d398199e50e972b5d65831f2.mp3",
      なし: "https://cdn.sanity.io/files/ebw9h979/production/45d5458b9837ed0b607774f7199ed0765fb7417d.mp3",
      こし: "https://cdn.sanity.io/files/ebw9h979/production/93cd0a2dbae2c996fd11770ca49ca0bde4003f47.mp3",
      ちち: "https://cdn.sanity.io/files/ebw9h979/production/f44b6a716c8cb9b1d847f43ceecfe93dab9f7765.mp3",
      そふ: "https://cdn.sanity.io/files/ebw9h979/production/7acdc08203ac3281cf54588c5679843ef4ef932b.mp3",
      はなす:
        "https://cdn.sanity.io/files/ebw9h979/production/edcbfbe099afc544300863c2b45e8f526110d220.mp3",
      つかう:
        "https://cdn.sanity.io/files/ebw9h979/production/565f00f5fafb8440cd7040b7a976bae7a21447bd.mp3",
      おそい:
        "https://cdn.sanity.io/files/ebw9h979/production/0693d6def40b09cda00527ab383ca2b119f6af0d.mp3",
      ちかい:
        "https://cdn.sanity.io/files/ebw9h979/production/4705d3558ac62d3da076e186c7ecf93d147c0953.mp3"
    }
  },
  "learn-the-m-row-hiragana-lesson-7": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/2178d9509a325ec64b6d72bac347c99f17dee9ed.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 I just learned the M-row with Hari — let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/ca0721339ab8ea04d771ff7d3ef26361c42ae2b7.mp3",
    thanksText:
      "Arigatou! You finished the Lesson 7 quiz 🎉 Matane — see you in the next lesson!",
    wordAudio: {
      まち: "https://cdn.sanity.io/files/ebw9h979/production/d9ddeafb0fb3c8a12105abdfed69a7ebeb12ffac.mp3",
      みち: "https://cdn.sanity.io/files/ebw9h979/production/6f27b5a1ec9fdd046791779644c67919f22cf90f.mp3",
      むし: "https://cdn.sanity.io/files/ebw9h979/production/16c287125823e1f8d4026de516b23752b48b4bca.mp3",
      め: "https://cdn.sanity.io/files/ebw9h979/production/d6246531f29be162dbdb3ff3e9f3c6145512eafe.mp3",
      もも: "https://cdn.sanity.io/files/ebw9h979/production/3c04b302a1358b732c057245fa4bf9c4878c45cf.mp3",
      かみ: "https://cdn.sanity.io/files/ebw9h979/production/de9c5c971075076361b9d84b9248f6f2272daf70.mp3",
      みみ: "https://cdn.sanity.io/files/ebw9h979/production/660ec76648fcc41d47c5ee6e5438161bfb8df8ee.mp3",
      くも: "https://cdn.sanity.io/files/ebw9h979/production/1ae419095b61e567e2eee4d799ff3676376b4138.mp3",
      まめ: "https://cdn.sanity.io/files/ebw9h979/production/bad6860669492fff7ea313e8c6dfdfb73cfa9c7e.mp3",
      むね: "https://cdn.sanity.io/files/ebw9h979/production/5a5ce58224193629d77eeb863acd8d4fa6416357.mp3",
      みせ: "https://cdn.sanity.io/files/ebw9h979/production/c8f1e40a72100da5b25026a52830a508448dfe55.mp3",
      まつ: "https://cdn.sanity.io/files/ebw9h979/production/53603441d147b13a341c720d247fb550799bf0ef.mp3",
      ひも: "https://cdn.sanity.io/files/ebw9h979/production/283c27a923b0f82c541d658be90b3ef883e19ecd.mp3",
      うみ: "https://cdn.sanity.io/files/ebw9h979/production/4935f8c09a4c3d0b671fb38b2b9a8709f8d05a00.mp3",
      さめ: "https://cdn.sanity.io/files/ebw9h979/production/6604dd619d4a6b6f54d9ea712fcfe22c54bc9004.mp3"
    }
  },
  "can-you-read-these-5-japanese-words-vocabulary-set-7": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/b086d13ba24e0fa8a1f97130972ce5728ec3c38e.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 I just learned five new words with Hari — let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/e90e357c9ec44826d612978d6f668548f1755c95.mp3",
    thanksText:
      "Arigatou! You finished the Set 7 quiz 🎉 Matane — see you in the next lesson!",
    wordAudio: {
      くま: "https://cdn.sanity.io/files/ebw9h979/production/1a55ffa41e1b7906ce73efbdfb9948df8c3da574.mp3",
      きもの: "https://cdn.sanity.io/files/ebw9h979/production/e45b0f5da10d4cc1981709df2c483559315cd58c.mp3",
      せみ: "https://cdn.sanity.io/files/ebw9h979/production/61dd95ca1c0e1d922544f6432971a3411fd6fb63.mp3",
      あさひ: "https://cdn.sanity.io/files/ebw9h979/production/2c852f3443813e566f2a895fc4c53db68cab66c8.mp3",
      うま: "https://cdn.sanity.io/files/ebw9h979/production/36d1882a3b25b5fd4c5bfa580e8070c879171fa9.mp3",
      むかし: "https://cdn.sanity.io/files/ebw9h979/production/ce9be431962506b57e051371fc528c2b92e3abe0.mp3",
      おもい: "https://cdn.sanity.io/files/ebw9h979/production/d45f15c349c6c7896061400752407d70f9408422.mp3",
      なまえ: "https://cdn.sanity.io/files/ebw9h979/production/f61f1bf14c332be49732c80a989730fd18689a09.mp3",
      まいにち: "https://cdn.sanity.io/files/ebw9h979/production/57edd37a6bd0a6985f58e5c0c245d3607611b124.mp3",
      たま: "https://cdn.sanity.io/files/ebw9h979/production/fd4089ab2a6fced63519037408052e11157db846.mp3",
      もち: "https://cdn.sanity.io/files/ebw9h979/production/b0f753f89de2f75499e21c4cd66b9a6b0b0b8813.mp3",
      かめ: "https://cdn.sanity.io/files/ebw9h979/production/bf36afbec254e14503a201875bdb6ec401555e09.mp3",
      さむい: "https://cdn.sanity.io/files/ebw9h979/production/1494a87f9dd5631a5282bbb0b9cddb25ecfdc480.mp3",
      いもうと: "https://cdn.sanity.io/files/ebw9h979/production/5d2d918506704885e659cd3ea1cc8fcc66a89a0e.mp3",
      あまい: "https://cdn.sanity.io/files/ebw9h979/production/f102a5cf21b321dd67aee5e6d6cf70471174cd1c.mp3"
    }
  },
  "learn-the-y-row-hiragana-lesson-8": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/8ebc38f995cf88d43bb22d74ab66ca9b8d4fcfe5.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 I just learned the Y-row with Hari — let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/e64f15d628d4e1ca05a9ecdfb69da3d42e4172ee.mp3",
    thanksText:
      "Arigatou! You finished the Lesson 8 quiz 🎉 Matane — see you in the next lesson!",
    wordAudio: {
      やま: "https://cdn.sanity.io/files/ebw9h979/production/caa8cf3f2e53feec42c8e35d8bed563366bab75f.mp3",
      ゆき: "https://cdn.sanity.io/files/ebw9h979/production/33281011f0b33b4fd63107a09dd1dc59803fbe79.mp3",
      よこ: "https://cdn.sanity.io/files/ebw9h979/production/1d665dc618863aafaa5ffb4c80c59142266aa2aa.mp3",
      やすい: "https://cdn.sanity.io/files/ebw9h979/production/d23d6db213ea09c7ff8ecd221305f3640374e8e7.mp3",
      ゆめ: "https://cdn.sanity.io/files/ebw9h979/production/3fd06c3f110f4fbb3f347767b4a210497a9f8aca.mp3",
      ゆうき: "https://cdn.sanity.io/files/ebw9h979/production/773cdbdb6d0d30691ca70c21b508ec977a65f56c.mp3",
      よやく: "https://cdn.sanity.io/files/ebw9h979/production/a1417aa36837b684463f3f99b9f32196ecdd600d.mp3",
      あやしい: "https://cdn.sanity.io/files/ebw9h979/production/e645df3bb070a362b60069c3615773c8efd53ad5.mp3",
      もやし: "https://cdn.sanity.io/files/ebw9h979/production/cbac1f84e78da553a9e33ce17bf59236253fb19a.mp3",
      ゆかた: "https://cdn.sanity.io/files/ebw9h979/production/cb1dee95041f3fb66ae19b7f1d3c778d486d0ecc.mp3",
      よい: "https://cdn.sanity.io/files/ebw9h979/production/fb0f693eadb85e48012e6b4ed69055cc5d6bfbb0.mp3",
      やさい: "https://cdn.sanity.io/files/ebw9h979/production/72142cac6fbf074166d0405ef3f695207a7b7a73.mp3",
      あゆ: "https://cdn.sanity.io/files/ebw9h979/production/73ae6a36f6a551a2c130ad891dc98645d9952950.mp3",
      はやい: "https://cdn.sanity.io/files/ebw9h979/production/cff297e5a396622f37d0b9447b5ba79a8a36b45e.mp3",
      やさしい: "https://cdn.sanity.io/files/ebw9h979/production/b0ba252860caa7e90b1812926688beacd689b73d.mp3"
    }
  },
  "can-you-read-these-5-japanese-words-vocabulary-set-8": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/2e3338d68338c8775c58e692c3019bbbb275e227.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 I just learned five new words with Hari — let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/7996063043e2404e9df5ae6ae396492b4d86b481.mp3",
    thanksText:
      "Arigatou! You finished the Set 8 quiz 🎉 Matane — see you in the next lesson!",
    wordAudio: {
      ゆうひ: "https://cdn.sanity.io/files/ebw9h979/production/e5ad151b2de7d8beb39bbed757546359434e93d9.mp3",
      たいよう: "https://cdn.sanity.io/files/ebw9h979/production/dac71b4a5f1d7da2ee4d64f47c993d804f1d4347.mp3",
      えいゆう: "https://cdn.sanity.io/files/ebw9h979/production/c983128ecdc1b73fdcf74a6d84aff1a740f2c6f4.mp3",
      ゆうめい: "https://cdn.sanity.io/files/ebw9h979/production/9e6710f379160d9ec8e622a35d994bb13fdcb13f.mp3",
      せいゆう: "https://cdn.sanity.io/files/ebw9h979/production/a0f2c3b55c39e09ceafdd086fd466e9c944352ff.mp3",
      よてい: "https://cdn.sanity.io/files/ebw9h979/production/dc0dfe988bfe7df7e60ded1ab0712de2067adaa4.mp3",
      あやめ: "https://cdn.sanity.io/files/ebw9h979/production/ff2b24d7a2bf114a7094dcaec10dc149b710c860.mp3",
      もよう: "https://cdn.sanity.io/files/ebw9h979/production/b4827f6bcc06c9d4c9efe7616938163c1cff0548.mp3",
      ゆうやけ: "https://cdn.sanity.io/files/ebw9h979/production/05bef89375c83dfbff64b475b30b99b9595b5899.mp3",
      ゆたか: "https://cdn.sanity.io/files/ebw9h979/production/77a7b7c00e7e639bd3ad77e5fc592983d0f70e7e.mp3",
      せいかい: "https://cdn.sanity.io/files/ebw9h979/production/e318fd29d8e9f62df7fe15044a0e44b3a5d9b53f.mp3",
      いや: "https://cdn.sanity.io/files/ebw9h979/production/1ecc7300cb747a85ae66b8ad1ccba6da71c22c72.mp3",
      こや: "https://cdn.sanity.io/files/ebw9h979/production/c4dbe43fa1896ce83124ea501e8d78eb5be23cc8.mp3",
      さゆう: "https://cdn.sanity.io/files/ebw9h979/production/86fd1e337152037118095d82c78e578aa6122374.mp3",
      ゆかい: "https://cdn.sanity.io/files/ebw9h979/production/f6e0fd11a0e95c3197f6939f121ae3cb4840bcd7.mp3"
    }
  },
  "learn-the-r-row-hiragana-lesson-9": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/922945802e003874706d1031f0da8515b78038df.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 I just learned the R-row with Hari — let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/71b855ec9a5b3a1eb4e2a028fe940b7c130120c6.mp3",
    thanksText:
      "Arigatou! You finished the Lesson 9 quiz 🎉 Matane — see you in the next lesson!",
    wordAudio: {
      りす: "https://cdn.sanity.io/files/ebw9h979/production/bcff52ec4ae38120d59eaa1a43dec4a9b85a9ee3.mp3",
      らく: "https://cdn.sanity.io/files/ebw9h979/production/a94a29f77f1e8618b032b52c6146cdf17c2a3c36.mp3",
      るす: "https://cdn.sanity.io/files/ebw9h979/production/9d8a60b03bdf33c464e81471111316e3f8071de4.mp3",
      れきし: "https://cdn.sanity.io/files/ebw9h979/production/c8a6a5f54a785eb1cf6e3ea50f3a86a69e185d58.mp3",
      ろうそく: "https://cdn.sanity.io/files/ebw9h979/production/8cfdd64f84bf2379baf61ebf12fb9e30bbd37963.mp3",
      くるま: "https://cdn.sanity.io/files/ebw9h979/production/5ddbbc1906ee6238db4d994869bbb1a7924dbb96.mp3",
      さる: "https://cdn.sanity.io/files/ebw9h979/production/53da0034d99251dd1855f9c7b621e599ac5dd75a.mp3",
      はる: "https://cdn.sanity.io/files/ebw9h979/production/3f1afbfd82dc19ec4bfe301eb55030d79b0b89cf.mp3",
      りかい: "https://cdn.sanity.io/files/ebw9h979/production/31505d5b135e24b034e18ab47e0cf1abe48e4bf8.mp3",
      まる: "https://cdn.sanity.io/files/ebw9h979/production/33f75a86aa8f44894da2e712e95e21a0bedecf6a.mp3",
      ひる: "https://cdn.sanity.io/files/ebw9h979/production/7854b40b0f37d583fdce652213b08ff06e9d4937.mp3",
      よる: "https://cdn.sanity.io/files/ebw9h979/production/25eb9add1e8fd4042e264ff100e7f9a68880fc23.mp3",
      これ: "https://cdn.sanity.io/files/ebw9h979/production/323816b360b8f4c705e7a4e65e1f6ff9d0d819f4.mp3",
      かるい: "https://cdn.sanity.io/files/ebw9h979/production/ab461eedf1804cbb8b46d6498fd4384e6735fa30.mp3",
      それ: "https://cdn.sanity.io/files/ebw9h979/production/86247cc38b4bbcc746d66cb0cb1de03c108832c8.mp3"
    }
  },
  "can-you-read-these-5-japanese-words-vocabulary-set-9": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/0743a0319bfb029565857005a216b5ce267b1305.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 I just learned five new words with Hari — let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/0dbde9fb86a14b5cc1fa42ab72254e780aaff9e2.mp3",
    thanksText:
      "Arigatou! You finished the Set 9 quiz 🎉 Matane — see you in the next lesson!",
    wordAudio: {
      つる: "https://cdn.sanity.io/files/ebw9h979/production/372386164bb3907ea7e88d8652f0404082ef6ccf.mp3",
      しろい: "https://cdn.sanity.io/files/ebw9h979/production/0487b47195318c5e40a0a9248f41cff26eedf559.mp3",
      さくら: "https://cdn.sanity.io/files/ebw9h979/production/7ef64141e4650f9f5244ea9ef1211f67eb48e3ce.mp3",
      あられ: "https://cdn.sanity.io/files/ebw9h979/production/c0aee94e5ada8828e9d0a545adbe83bd6a842349.mp3",
      こおり: "https://cdn.sanity.io/files/ebw9h979/production/18b89b38335928744f8db97a48cbf7649a84a616.mp3",
      きいろ: "https://cdn.sanity.io/files/ebw9h979/production/9cef6c314f876f906dc23aa46fe9d66aa5b89d18.mp3",
      くろい: "https://cdn.sanity.io/files/ebw9h979/production/3aebc9b7e2b5b85306f20625e6d3ef2c67e3cd0d.mp3",
      はしる: "https://cdn.sanity.io/files/ebw9h979/production/c2043f61475ef94190901b998ed20550a935418d.mp3",
      さめる: "https://cdn.sanity.io/files/ebw9h979/production/c744f90a9b928af250e4fa9cfdd08fc88855a242.mp3",
      りゆう: "https://cdn.sanity.io/files/ebw9h979/production/875d0ac155de99fd36b429874642966dddbef811.mp3",
      そら: "https://cdn.sanity.io/files/ebw9h979/production/4aa90a0321667d744c53ec229a2a6cdb677fe429.mp3",
      ほたる: "https://cdn.sanity.io/files/ebw9h979/production/99952c87801d4ea604a937762327cd9b92527511.mp3",
      きり: "https://cdn.sanity.io/files/ebw9h979/production/6d4799a15c5e2bc5d2e97d4a47eb8d6adaa12fbf.mp3",
      あり: "https://cdn.sanity.io/files/ebw9h979/production/7bae6a3293faaf3f1c3befd5ccc88acecf8f1e2f.mp3",
      ゆれる: "https://cdn.sanity.io/files/ebw9h979/production/62cbd30fde030d517d09255c3e3666b11cb166cc.mp3"
    }
  },
  "learn-the-w-row-hiragana-lesson-10": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/a3761c1bbe759f03f69d43f0ca3fb56c2a2bae9c.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 I just learned the last letters with Hari — all 46 hiragana complete! Let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/350aea242ad6cc68499d35e7e6664d0d02c406ee.mp3",
    thanksText:
      "Arigatou! You finished the Lesson 10 quiz 🎉 All 46 hiragana — you did it! Matane — see you in the next lesson!",
    wordAudio: {
      わに: "https://cdn.sanity.io/files/ebw9h979/production/149996f78fd715846d073ac6611ebae8af1da55b.mp3",
      ほん: "https://cdn.sanity.io/files/ebw9h979/production/b9f17fdffe7381e6ca7258e6f11d8ef44b1dc296.mp3",
      さん: "https://cdn.sanity.io/files/ebw9h979/production/71923aa2dcccbb13f4bc68dad677d1c47567dfa8.mp3",
      にほん: "https://cdn.sanity.io/files/ebw9h979/production/ff4bb986e0045737bd13246f1cce37cd4b89b5fe.mp3",
      わかい: "https://cdn.sanity.io/files/ebw9h979/production/3f43c78e965cd59db875009cf96fb80a3d39c7ab.mp3",
      せんせい: "https://cdn.sanity.io/files/ebw9h979/production/1b986136436a509670ac1c59bddc8d8d08717ccd.mp3",
      てんき: "https://cdn.sanity.io/files/ebw9h979/production/6186c073fe1e7985a74b6170789224b52bb14e3a.mp3",
      あんない: "https://cdn.sanity.io/files/ebw9h979/production/67721526ea4bfd40f212fbf2bbb999713e6bccdb.mp3",
      しんかんせん: "https://cdn.sanity.io/files/ebw9h979/production/d1a36074d9062a3c9b7e640989ebedfd0aeee799.mp3",
      かわ: "https://cdn.sanity.io/files/ebw9h979/production/c6c416333352ce1cfde79ca1a967e769b35ff2fb.mp3",
      わすれる: "https://cdn.sanity.io/files/ebw9h979/production/8da8373f38a7774c970ea74d169705e92f5ff9fb.mp3",
      わらう: "https://cdn.sanity.io/files/ebw9h979/production/a7b7d8c23f2bc06f3870280544952e04a6067803.mp3",
      こんや: "https://cdn.sanity.io/files/ebw9h979/production/68dde7741dc91db159b2a5b58d7c7eb1aa0296b5.mp3",
      わたし: "https://cdn.sanity.io/files/ebw9h979/production/2e62220285f0904b5e45b7b8c8e2973bef4555ca.mp3",
      けんか: "https://cdn.sanity.io/files/ebw9h979/production/16937224ce0f14dec20d4e4d5d3b173b97f0e274.mp3"
    }
  },
  "can-you-read-these-5-japanese-words-vocabulary-set-10": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/80d5a24d3d3d9f96f798c758685030ef335a28f8.mp3",
    welcomeText:
      "Namaste! I'm Bholu — I just learned five new words with Hari, including a dog's bark! Let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/f6a92b175d4da97cca2afa574a33cf12ccdb31a9.mp3",
    thanksText:
      "Arigatou! You finished the Set 10 quiz — you can read all the basic letters now! Matane, see you in the next lesson!",
    wordAudio: {
      わん: "https://cdn.sanity.io/files/ebw9h979/production/c5bdafd56d2b42462bcfe68bd0e7b0ed424e7766.mp3",
      あんしん: "https://cdn.sanity.io/files/ebw9h979/production/692f4f6f3a1971f9efa5d60652eb57ce86fd7b7f.mp3",
      せんたく: "https://cdn.sanity.io/files/ebw9h979/production/cb9e244418842a7d0f70cab29b25c9b3771e8a0c.mp3",
      さんかく: "https://cdn.sanity.io/files/ebw9h979/production/2ad89c17f4db4decc09b0f27d418f1303a7e62eb.mp3",
      れんらく: "https://cdn.sanity.io/files/ebw9h979/production/f524bea5a4c7e0c7e0c3ca84d92571d37500a54e.mp3",
      すいえい: "https://cdn.sanity.io/files/ebw9h979/production/26f47a60130d160399329c23ae2a57b6112a7f10.mp3",
      てんさい: "https://cdn.sanity.io/files/ebw9h979/production/755a64b5774db596de04686e034f40f5f77fee66.mp3",
      あたらしい: "https://cdn.sanity.io/files/ebw9h979/production/fc510fa9fd2558fac9fe1e8750512f9a6c5a70d5.mp3",
      せんろ: "https://cdn.sanity.io/files/ebw9h979/production/e283a58a73ca858e473ad52f595036f7d6565760.mp3",
      にんき: "https://cdn.sanity.io/files/ebw9h979/production/490cba2dd5cfb6737ba587f35ce0262ed5ad1b21.mp3",
      らいねん: "https://cdn.sanity.io/files/ebw9h979/production/275f4a14592c258dc88142ff7bdac9f84a774e37.mp3",
      かいわ: "https://cdn.sanity.io/files/ebw9h979/production/7f31d197e38f5f4b86184bfe26794be004ca0f7d.mp3",
      わんわん: "https://cdn.sanity.io/files/ebw9h979/production/05662dab913f77a1cc352a82ddf1542ae8fbb607.mp3",
      わすれもの: "https://cdn.sanity.io/files/ebw9h979/production/296fff86fea97e55299b65a13d408497999a51cb.mp3",
      せんねん: "https://cdn.sanity.io/files/ebw9h979/production/549bb6b129853e0d7790dafc4e92e08125026675.mp3"
    }
  },
  "learn-dakuten-g-row-hiragana-lesson-11": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/8d91a6845cf18fb4772241ed88e536241e4d8671.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 I just learned the buzzing G-row with Hari — 51 characters now! Let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/0b177f61a9b5cc516f1fda1c0461265fc76e2ec6.mp3",
    thanksText:
      "Arigatou! You finished the Lesson 11 quiz 🎉 The G-row buzzes on! Matane — see you in the next lesson!",
    wordAudio: {
      かご: "https://cdn.sanity.io/files/ebw9h979/production/f8e4139b61b36759ce2c141163e3960a485026b0.mp3",
      げんき: "https://cdn.sanity.io/files/ebw9h979/production/2b61504a55de4321b195b563571c3d3f7bfd853c.mp3",
      りんご: "https://cdn.sanity.io/files/ebw9h979/production/6cef2c47c7ee97e54c8360bb4fee8d432c8685a1.mp3",
      かぎ: "https://cdn.sanity.io/files/ebw9h979/production/bd6c9761e718ce63e2340728c3ccd2223171f2c6.mp3",
      ぎんこう: "https://cdn.sanity.io/files/ebw9h979/production/a4b0f913a0b8b4db6675ab92979652f62ca93051.mp3",
      かげ: "https://cdn.sanity.io/files/ebw9h979/production/156772de0618ca7741a370e5a6bdadc38cd4937f.mp3",
      かぐ: "https://cdn.sanity.io/files/ebw9h979/production/eb4bc2aa2482f0f790f14db6526447d0993ca925.mp3",
      がくせい: "https://cdn.sanity.io/files/ebw9h979/production/90e952355f2964ed06e544902a67fc035aa4e0b0.mp3",
      ごはん: "https://cdn.sanity.io/files/ebw9h979/production/a3e944419fcd337f10e50776a03a5628858aa506.mp3",
      ごみ: "https://cdn.sanity.io/files/ebw9h979/production/1e468b6fce472eb60dc2236116a20409b51c27a2.mp3",
      ごがつ: "https://cdn.sanity.io/files/ebw9h979/production/d39d519bd14f4b04a726120d765ea7d3358dfcaa.mp3",
      がいこく: "https://cdn.sanity.io/files/ebw9h979/production/86c78d5a5a144cf83ab1e806df0a8dbe82917544.mp3",
      ごうかく: "https://cdn.sanity.io/files/ebw9h979/production/b977cf781e5cd6f1543a816d651a0e1f53704a5d.mp3",
      かがく: "https://cdn.sanity.io/files/ebw9h979/production/8b728f54058008ebe9cea7473fe049dfb7eceed5.mp3",
      かがみ: "https://cdn.sanity.io/files/ebw9h979/production/6af16de0f1ecdd94dd412b8be55d50ad30c2aebd.mp3"
    }
  },
  "can-you-read-these-5-japanese-words-vocabulary-set-11": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/e2aa323d3c6e62c24dba2dc100c0be34ca22b4f7.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 I just learned five new G-row words with Hari — the buzzing sounds are so much fun! Let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/ab4e9f237cc948edf13ffa146c899abdb54af464.mp3",
    thanksText:
      "Arigatou! You finished the Set 11 quiz 🎉 Fifteen G-row words — you're buzzing along! Matane — see you in the next lesson!",
    wordAudio: {
      ごろごろ: "https://cdn.sanity.io/files/ebw9h979/production/09872ac5769b00c68ae29f63b98936a1f1af9d08.mp3",
      ごご: "https://cdn.sanity.io/files/ebw9h979/production/91d05623c5f8c1098559d72e3c23a90e2ad7469b.mp3",
      ひるごはん: "https://cdn.sanity.io/files/ebw9h979/production/6b871672dad9b570e38953fc7de4c3837c39c016.mp3",
      げんかん: "https://cdn.sanity.io/files/ebw9h979/production/9c2a98f5261e238c8e3d3763f48d5b83b26c4b1d.mp3",
      ぐるぐる: "https://cdn.sanity.io/files/ebw9h979/production/8efb91312f8349626b598eb44b45682f78cd0303.mp3",
      ぐあい: "https://cdn.sanity.io/files/ebw9h979/production/12c0900ebaefe8693e5fccc490d899d8e0a4b65b.mp3",
      かがやく: "https://cdn.sanity.io/files/ebw9h979/production/78b6052442322059dc7befd3ae54eebd69e29bc4.mp3",
      ごちそう: "https://cdn.sanity.io/files/ebw9h979/production/69ceb2e77868d5164bd8af6fcd55cfd822adc700.mp3",
      がまん: "https://cdn.sanity.io/files/ebw9h979/production/5e57b5eb2c67c9b3f22aad10b23e8ecdce682e90.mp3",
      かんがえる: "https://cdn.sanity.io/files/ebw9h979/production/65d3da67e831b744b8e779f5666d2447be5a9a90.mp3",
      ゆうがた: "https://cdn.sanity.io/files/ebw9h979/production/1f578975c4ca7faf120a93a376eb6fef81254536.mp3",
      ごうけい: "https://cdn.sanity.io/files/ebw9h979/production/647d9d9ab488b9bce40aa18fd8ce08bb5505ff44.mp3",
      ごしごし: "https://cdn.sanity.io/files/ebw9h979/production/14fe908406673d766258b9269891ca76691818d8.mp3",
      ごま: "https://cdn.sanity.io/files/ebw9h979/production/c4bb0c9f407e8cad0f74ea4905b98a3836d992a7.mp3",
      げんいん: "https://cdn.sanity.io/files/ebw9h979/production/ea7f3fc2978138567a8ce2142b5e58c54a9ee134.mp3"
    }
  },

  "learn-dakuten-z-row-hiragana-lesson-12": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/60ce24f7b0af86d75f07348f9313fa82803b50f3.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 I just learned the Z-row with Hari — the buzzing sounds are so much fun! Let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/dc45d53196a4b5afd9944bc42ee284b47b2d01fa.mp3",
    thanksText:
      "Arigatou! You finished the Lesson 12 quiz 🎉 Fifteen Z-row words — you're buzzing along! Matane — see you in the next lesson!",
    wordAudio: {
      かぜ: "https://cdn.sanity.io/files/ebw9h979/production/b7b364abad9e47f36a40af492d7ae44802d2149a.mp3",
      じかん: "https://cdn.sanity.io/files/ebw9h979/production/469d861515710ae2a6be5f18a49e35dbc74b21fd.mp3",
      ぞう: "https://cdn.sanity.io/files/ebw9h979/production/5ee1d4d2aa53d7bf1df603c3f98d36b89d3ca31c.mp3",
      すず: "https://cdn.sanity.io/files/ebw9h979/production/13d3a7e25c247039541179cfb0cd5e49159d35b4.mp3",
      かず: "https://cdn.sanity.io/files/ebw9h979/production/62644b1e419a3246a88d020bf7a41c179c9683f3.mp3",
      ざんねん: "https://cdn.sanity.io/files/ebw9h979/production/d9ad197552cb4553bde75457c78a3256d8f3ed27.mp3",
      じゆう: "https://cdn.sanity.io/files/ebw9h979/production/679bc28e6ef524ac65b63fc1e097a27931d934b8.mp3",
      かんじ: "https://cdn.sanity.io/files/ebw9h979/production/ad6e520b7525da41500220ac7ea28c13e6c9eb7a.mp3",
      じしん: "https://cdn.sanity.io/files/ebw9h979/production/07c800c1860ac4a6b5386f0ec4d73f0449ed5209.mp3",
      ぜんいん: "https://cdn.sanity.io/files/ebw9h979/production/b348803b9a9ae04ef740f6dfe0a8b7e1083b71b1.mp3",
      かいぞく: "https://cdn.sanity.io/files/ebw9h979/production/e637407b7a312a8a498df95bf0e97e5ba29eccda.mp3",
      じんせい: "https://cdn.sanity.io/files/ebw9h979/production/cda9137419fe6cf659abe5e229bb61d5baa0aac8.mp3",
      ざわざわ: "https://cdn.sanity.io/files/ebw9h979/production/4ac9aa41c86c38ff8772529b818d5ac6b46201b7.mp3",
      じつは: "https://cdn.sanity.io/files/ebw9h979/production/beb6624d7e0f908c357a6281eb9fe678f310823b.mp3",
      じんこう: "https://cdn.sanity.io/files/ebw9h979/production/8508bdf8c2d5e8d6ba66a2e534b4dea8f9bb1dc6.mp3"
    }
  },
  "can-you-read-these-5-japanese-words-vocabulary-set-12": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/ae707d65854b8419fb9c826ca0495b44aa0062d0.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 I just learned five new words with Hari — mornings, aquariums, and one very sly elephant! Let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/b934132bc91057cfae5892e2aaa48bddd8a41bf9.mp3",
    thanksText:
      "Arigatou! You finished the Set 12 quiz 🎉 Fifteen words — mornings to volcanoes — you're buzzing along! Matane — see you in the next lesson!",
    wordAudio: {
      ごぜん: "https://cdn.sanity.io/files/ebw9h979/production/a69a85f498f80e86393b6ad86786d07b42a22f9b.mp3",
      すいぞくかん: "https://cdn.sanity.io/files/ebw9h979/production/f71d5f81041c3643954430d84a2e1ef616e9cb5b.mp3",
      ざくろ: "https://cdn.sanity.io/files/ebw9h979/production/df659dd6a030ef3d8f25d242cf9797876f5ce28e.mp3",
      ぜんざい: "https://cdn.sanity.io/files/ebw9h979/production/280276530b5fff9c79845c087d71c8f4436180ee.mp3",
      ずるい: "https://cdn.sanity.io/files/ebw9h979/production/d8151f7de558adf4b3237c044df6e70d77f6678d.mp3",
      ぞうきん: "https://cdn.sanity.io/files/ebw9h979/production/69f94f2cda282e239373116cae7eb906ec15b1a3.mp3",
      すずめ: "https://cdn.sanity.io/files/ebw9h979/production/d2281004055e6ea8ba8329af1e494ab8c70d53e2.mp3",
      すずしい: "https://cdn.sanity.io/files/ebw9h979/production/e8cd3acb5a6c6cfdd1b479008603e45e1ac133fb.mp3",
      かざん: "https://cdn.sanity.io/files/ebw9h979/production/69e53077dac2ac95a4a81c7b76daf14b3fde72d4.mp3",
      かんぜん: "https://cdn.sanity.io/files/ebw9h979/production/65103ba6a3c434ad18507155a5022091abd2a9f4.mp3",
      げんざい: "https://cdn.sanity.io/files/ebw9h979/production/f450e5a303b7d2e4acc064e4660ca596f53f8f6f.mp3",
      じまん: "https://cdn.sanity.io/files/ebw9h979/production/84c3be6098e4c8684137b51ee891d091991b35c0.mp3",
      ざせき: "https://cdn.sanity.io/files/ebw9h979/production/c949d82815a78025cc86814504320555aa2cd5a4.mp3",
      ざる: "https://cdn.sanity.io/files/ebw9h979/production/289fd68119d7c7d532a78c9d5ef6c01c59cc608f.mp3",
      ざいこ: "https://cdn.sanity.io/files/ebw9h979/production/c13435bbd8c790327da440b3ef4f7d415b1545f2.mp3"
    }
  },
"learn-handakuten-p-row-hiragana-lesson-13": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/0dedfa9103cc64aee5677a71c3a6f00638f9729e.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 I just learned the P-row with Hari — the popping sounds are so much fun! Let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/7adac0d59aa26fdd8e869edf6bc310c02cdf7903.mp3",
    thanksText:
      "Arigatou! You finished the Lesson 13 quiz 🎉 Fifteen P-row words — you're popping along! Matane — see you in the next lesson!",
    wordAudio: {
      ぱん: "https://cdn.sanity.io/files/ebw9h979/production/69f0113eb8d97117e950a5ce8a663aaf993264bb.mp3",
      ぴかぴか: "https://cdn.sanity.io/files/ebw9h979/production/46bb41008c1e0e0dd57c2cf2800a66f75b65e9ea.mp3",
      さんぽ: "https://cdn.sanity.io/files/ebw9h979/production/b056870a343f266b2bda795e2b74e010e3e3cbb2.mp3",
      えんぴつ: "https://cdn.sanity.io/files/ebw9h979/production/26adad4fe94ec5fdd5c6002e34e51c7eb9da81f4.mp3",
      ぽかぽか: "https://cdn.sanity.io/files/ebw9h979/production/34f33f7f2bad1345b84c404311ae69edf2fbdd07.mp3",
      ぱぱ: "https://cdn.sanity.io/files/ebw9h979/production/3dafeecd1915b3fae83576ab5f3d3db1a6888969.mp3",
      ぺこぺこ: "https://cdn.sanity.io/files/ebw9h979/production/3636249277a6bf74319967ca8ca41a0de25e3ca6.mp3",
      ぱちぱち: "https://cdn.sanity.io/files/ebw9h979/production/0d1f5976f60046ee20ab310567bc1510afee159b.mp3",
      ぴよぴよ: "https://cdn.sanity.io/files/ebw9h979/production/4c85ef2b2c3b3d870be63794414a43968966d55e.mp3",
      ぽろぽろ: "https://cdn.sanity.io/files/ebw9h979/production/be56f213905f103cfe13dcc4d6ca2b7457042a7c.mp3",
      ぷかぷか: "https://cdn.sanity.io/files/ebw9h979/production/55c907b85067dc1964cc9c4b0eb0e3928aff65d2.mp3",
      ぱらぱら: "https://cdn.sanity.io/files/ebw9h979/production/74edaed877d3bf15f96bc5621372983a378fd4b0.mp3",
      ぴざ: "https://cdn.sanity.io/files/ebw9h979/production/0aff03fddcd7d94684358499799d4e5c89e353c5.mp3",
      ぺんぎん: "https://cdn.sanity.io/files/ebw9h979/production/994adce3c85c4bd3ce48104af3c65b22fec3494e.mp3",
      ぷりん: "https://cdn.sanity.io/files/ebw9h979/production/33e951712b5b4bfc463c8ebb2b9bbdd0e1ab1ccd.mp3"
    }
  },
  "can-you-read-these-5-japanese-words-vocabulary-set-13": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/188c94f5012f4407dadd2f9bb65dd6d783574cc6.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 I just learned five new party words with Hari — pink balloons, pasta, and one big surprise! Let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/877a004ffce3ef40c91c73eb9b88470221b8801d.mp3",
    thanksText:
      "Arigatou! You finished the Set 13 quiz 🎉 Fifteen words — pink to presents — you're popping along! Matane — see you in the next lesson!",
    wordAudio: {
      ぴんく: "https://cdn.sanity.io/files/ebw9h979/production/ad2c273a1b4f8eb51fa81f77f8142f6ec2ce3bfd.mp3",
      ぱすた: "https://cdn.sanity.io/files/ebw9h979/production/504c63247585be452ba1333267c78e52f17bb25b.mp3",
      ぴあの: "https://cdn.sanity.io/files/ebw9h979/production/7eecf2863b60d38ff8c6a407d80d236b2c844a54.mp3",
      ぴんぽん: "https://cdn.sanity.io/files/ebw9h979/production/d0d36a8eb3b5a217507e00decae32be63fb9cafd.mp3",
      ぷれぜんと: "https://cdn.sanity.io/files/ebw9h979/production/402f9f438dfb2faf5cd4942d51ac8eef54e2aaba.mp3",
      ぽすと: "https://cdn.sanity.io/files/ebw9h979/production/9605d54c1c77068b73024540ae8150d9867bb678.mp3",
      ぱそこん: "https://cdn.sanity.io/files/ebw9h979/production/61467af0513b27ac4417733222327649a34ca5d0.mp3",
      ぷりんと: "https://cdn.sanity.io/files/ebw9h979/production/95425a205de205e0e67fecfe101139c5c0c75432.mp3",
      ぴんち: "https://cdn.sanity.io/files/ebw9h979/production/83827ce6b7a7a5b9ecceacb3de1efa252b5994ba.mp3",
      ぺんき: "https://cdn.sanity.io/files/ebw9h979/production/46628db643f7fa3f93b5baecf4f51db62733ba06.mp3",
      ぽんず: "https://cdn.sanity.io/files/ebw9h979/production/4d7c46bff8dc0504ec763fa31041ed8f161fea3d.mp3",
      ぷにぷに: "https://cdn.sanity.io/files/ebw9h979/production/926c1a10cc3a89e00ff32127fe6ed2908239948e.mp3",
      ぴりぴり: "https://cdn.sanity.io/files/ebw9h979/production/fcb13da94b1ac8bb14e613a59bd84696d55d5a3e.mp3",
      ぺたぺた: "https://cdn.sanity.io/files/ebw9h979/production/9e3d26fa9dfd3c6a17768ddfc47c3cca3f86bdac.mp3",
      ぽたぽた: "https://cdn.sanity.io/files/ebw9h979/production/506b7fc9f3634789ea314b424696f132ee49eabc.mp3"
    }
  },
  "learn-dakuten-d-row-hiragana-lesson-14": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/a1148ecde6e2080609297745e4cc55af2f14b6b2.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 I just learned the D-row with Hari — the buzzing sounds are so much fun! Let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/965ebab962a6524a445e0e4deb268684d28213d7.mp3",
    thanksText:
      "Arigatou! You finished the Lesson 14 quiz 🎉 Fifteen D-row words — you're buzzing along! Matane — see you in the next lesson!",
    wordAudio: {
      だいがく: "https://cdn.sanity.io/files/ebw9h979/production/75a1f81844e9858f218d9cd77291fbb976722357.mp3",
      はなぢ: "https://cdn.sanity.io/files/ebw9h979/production/510cd9234e051baf883558e5d9f8a2c8614a3e8e.mp3",
      つづく: "https://cdn.sanity.io/files/ebw9h979/production/60077b2778b05b208c253ecb824db5ec9f10b24b.mp3",
      でぐち: "https://cdn.sanity.io/files/ebw9h979/production/0963ce617e00fb55af388ca541d8160c1c89df6e.mp3",
      どうぞ: "https://cdn.sanity.io/files/ebw9h979/production/28c325b1116bbb91d66f8b759d5289aa571d7e4c.mp3",
      だれ: "https://cdn.sanity.io/files/ebw9h979/production/ba0c37c03b339c1dd39ae21df74e498a28777445.mp3",
      だいすき: "https://cdn.sanity.io/files/ebw9h979/production/543b3d5e2a0501d6d858be691680c1b347827a65.mp3",
      でんき: "https://cdn.sanity.io/files/ebw9h979/production/69520d0ea135dbf30cbf1026ce6a61c0aa8f7ee2.mp3",
      どうぐ: "https://cdn.sanity.io/files/ebw9h979/production/6696e172056a1f6bc49c4785773e3d12b4a43461.mp3",
      まだ: "https://cdn.sanity.io/files/ebw9h979/production/f8dd915bdc8fe7b5700c06bc37e50f2aa8de2816.mp3",
      こども: "https://cdn.sanity.io/files/ebw9h979/production/bb905f8d41acd7ed79055f720ea371404204ad85.mp3",
      ひだり: "https://cdn.sanity.io/files/ebw9h979/production/0fc5127f4a24a0d51f0419b603e2ae29955dfa2a.mp3",
      みどり: "https://cdn.sanity.io/files/ebw9h979/production/8e83ec5830a2b1654896ce452eefde5ee86a3ff1.mp3",
      どうして: "https://cdn.sanity.io/files/ebw9h979/production/10cd5d9263824020114cf18c444505f2d3104dd9.mp3",
      でんわ: "https://cdn.sanity.io/files/ebw9h979/production/88a464140a2b41352d8ba102fc25f7e8ff258904.mp3"
    }
  },
  "can-you-read-these-5-japanese-words-vocabulary-set-14": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/f3bcceab2686df62a2c6c18a0f3650d5366b4ef5.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 Today I'm the chef — five new kitchen words with Hari: udon, oden, dango, and a very proud daikon! Let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/3ba0c99a0a5f3cb38972d81b65f99e23870a14f2.mp3",
    thanksText:
      "Arigatou! You finished the Set 14 quiz 🎉 Fifteen words — from the kitchen to the table — you're cooking along! Matane — see you in the next lesson!",
    wordAudio: {
      だいどころ: "https://cdn.sanity.io/files/ebw9h979/production/ba9cd089e7e1acf85e25ac278e7dfe301e5547a7.mp3",
      うどん: "https://cdn.sanity.io/files/ebw9h979/production/6bb94e727a8b997ba76a35999a7dad725005b857.mp3",
      おでん: "https://cdn.sanity.io/files/ebw9h979/production/93f071cfad0f135b904ba48a9aa140e875c31d58.mp3",
      だんご: "https://cdn.sanity.io/files/ebw9h979/production/13c9ed0cc3eab7c20531fd0517b5f3193a39c991.mp3",
      だいこん: "https://cdn.sanity.io/files/ebw9h979/production/1058ae441e3be4997a7c18e7a4b74fc017c891e9.mp3",
      かんづめ: "https://cdn.sanity.io/files/ebw9h979/production/6e59995ae758fce49abeb6994aa7697e4224b185.mp3",
      どらま: "https://cdn.sanity.io/files/ebw9h979/production/954b9011f170a846446f3675546ebfe346a7eda1.mp3",
      だんす: "https://cdn.sanity.io/files/ebw9h979/production/f911b174f31f1a64d3445dbe0490aae531702070.mp3",
      どきどき: "https://cdn.sanity.io/files/ebw9h979/production/1886297d6d43bbf162978cffb6a4df9c4c69ab78.mp3",
      どんどん: "https://cdn.sanity.io/files/ebw9h979/production/529d86806138423165dbf0d166504a80aa7ae98f.mp3",
      だいじ: "https://cdn.sanity.io/files/ebw9h979/production/f02481a31ba0a367a9b28965cdd5ae40e76db97e.mp3",
      そだてる: "https://cdn.sanity.io/files/ebw9h979/production/aff3b0fc65444ffd0f4862e2cbbbd750880d846c.mp3",
      おどろく: "https://cdn.sanity.io/files/ebw9h979/production/f7722b6ce040aef3a51fadf88ac44666143b1a7d.mp3",
      どれ: "https://cdn.sanity.io/files/ebw9h979/production/cf811e71e06b4378a54350ae833453a2177981be.mp3",
      どこ: "https://cdn.sanity.io/files/ebw9h979/production/5ded87129faf16fd49c4ee296df1b749bc5e77c5.mp3"
    }
  },
  "learn-dakuten-b-row-hiragana-lesson-15": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/7a751019159c950f6659559368899a78a6207b26.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 I just learned the B-row with Hari — the last buzzing row! Let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/54443632abd6a10e93c9289af3a45b45321a1a66.mp3",
    thanksText:
      "Arigatou! You finished the Lesson 15 quiz 🎉 Fifteen B-row words — twenty-five voices switched on! Matane — see you in the next lesson!",
    wordAudio: {
      かばん: "https://cdn.sanity.io/files/ebw9h979/production/295abf615d2b8687a97b66fda2c0cb3804b8feb6.mp3",
      えび: "https://cdn.sanity.io/files/ebw9h979/production/376f21776391c8b0c9de80c57f7391b99763d67e.mp3",
      ぶた: "https://cdn.sanity.io/files/ebw9h979/production/755928c36e00a29b9a30b259a4b03e20dcb486bd.mp3",
      たべもの: "https://cdn.sanity.io/files/ebw9h979/production/d338cd3f40ad6f5aac1a693bbfa950365a94aaa3.mp3",
      のぼる: "https://cdn.sanity.io/files/ebw9h979/production/05cf26ad321edfeb01936b27833b5783a6b76b21.mp3",
      ばん: "https://cdn.sanity.io/files/ebw9h979/production/f06a1bf60afd80cf12c1d9b7dab4b57f409ba065.mp3",
      あぶない: "https://cdn.sanity.io/files/ebw9h979/production/e9821549a1d4d872236e53d9367eb5e0051e177b.mp3",
      あそび: "https://cdn.sanity.io/files/ebw9h979/production/1fd4f6750992a7fbbde2e87f1ccdac716b9b649f.mp3",
      まなぶ: "https://cdn.sanity.io/files/ebw9h979/production/016b96477cf7b97caca2973c60f862a993ed3980.mp3",
      かべ: "https://cdn.sanity.io/files/ebw9h979/production/4da375492ccd5186db50395f28db3dfca931f812.mp3",
      へび: "https://cdn.sanity.io/files/ebw9h979/production/3a3470a36f84b35757fc1feda7f0d635b39c4147.mp3",
      はなび: "https://cdn.sanity.io/files/ebw9h979/production/56ce345358e63c7ad9e110a4ef23818a55bc5c19.mp3",
      おぼえる: "https://cdn.sanity.io/files/ebw9h979/production/83d6fbd904e622afa295ff52831733d372145e15.mp3",
      ぼんさい: "https://cdn.sanity.io/files/ebw9h979/production/2c3a080f1e97f46fb313c374240835d542e940bc.mp3",
      こんぶ: "https://cdn.sanity.io/files/ebw9h979/production/83d830fdf1f32ad919c3866e51e099f6cb8e7a6d.mp3"
    }
  },
  "can-you-read-these-5-japanese-words-vocabulary-set-15": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/2c7386ad9f06759a9af6fc2edbd2673e7541efed.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 Today everything bounces — five new everyday words with Hari: bara, a rose, and boku — that's me! Let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/4203ba28115f09252af3e6b5c43188d511cba4eb.mp3",
    thanksText:
      "Arigatou! You finished the Set 15 quiz 🎉 Fifteen words — from a rose to a button, everyday words you'll actually say! Matane — see you in the next lesson!",
    wordAudio: {
      ばら: "https://cdn.sanity.io/files/ebw9h979/production/9dfd46704bca892acad23bad103d1813991103f3.mp3",
      びん: "https://cdn.sanity.io/files/ebw9h979/production/deacb377e6026319c52f7eee89b797dea00b2bb7.mp3",
      あぶら: "https://cdn.sanity.io/files/ebw9h979/production/f6857ae704abf73fa6e8eb08d637d2ca652210bb.mp3",
      べんり: "https://cdn.sanity.io/files/ebw9h979/production/0859b04f01c77d42bdfcecedacf45d1d0a503a28.mp3",
      ぼく: "https://cdn.sanity.io/files/ebw9h979/production/3a5eddab591a7b4b27cadff2aae7aaf57abc6d0f.mp3",
      べつ: "https://cdn.sanity.io/files/ebw9h979/production/a6c42565955d4e1c93a8f94c443a70642d35ac59.mp3",
      さびしい: "https://cdn.sanity.io/files/ebw9h979/production/68ab3e1c82b4627ec3517b9f48e964fb3193aae8.mp3",
      ぶんか: "https://cdn.sanity.io/files/ebw9h979/production/f778af91cfe07011a5af440d47453bc81a87d15a.mp3",
      ぶらんこ: "https://cdn.sanity.io/files/ebw9h979/production/43128375d7547eb20a95d808976ce10fe6556cdc.mp3",
      ぼたん: "https://cdn.sanity.io/files/ebw9h979/production/2a8bab8d033e80c38f439c9a767943ae685b0240.mp3",
      べに: "https://cdn.sanity.io/files/ebw9h979/production/6be10c615428cb19ef5e3eb13641e83720034163.mp3",
      びんかん: "https://cdn.sanity.io/files/ebw9h979/production/e502a561f68eb9dd09172ed1ee1646c040c9d9fa.mp3",
      おぼん: "https://cdn.sanity.io/files/ebw9h979/production/1c7754df41e44656d8dfc56e8d44650f02fe8138.mp3",
      ぼんやり: "https://cdn.sanity.io/files/ebw9h979/production/d8e975992dc35885c54044e7efb79b53c9226f92.mp3",
      べたべた: "https://cdn.sanity.io/files/ebw9h979/production/df841e8618f81cc9fe924fa310149b3db2074f64.mp3"
    }
  }
,

  "learn-combos-hiragana-lesson-16": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/ddd3e49b072c72b272220b867d451cd73b1be7fc.mp3",
    welcomeText:
      "Hi, I'm Bholu! Seventy-one letters — and now they combine! Let's read fifteen combo words together. Ready?",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/8e51727b9ffd33e36fd39882e30997ba84717113.mp3",
    thanksText:
      "You did it — hiragana is complete! Seventy-one letters and five tricks, all yours. See you tomorrow!",
    wordAudio: {
      がっこう: "https://cdn.sanity.io/files/ebw9h979/production/f1b17f2105134320576563eb70f248700d092338.mp3",
      しゃしん: "https://cdn.sanity.io/files/ebw9h979/production/c26ede5cbd70799952df38d8a7065cce7178497c.mp3",
      しゅくだい: "https://cdn.sanity.io/files/ebw9h979/production/6e67af68b1b5ea02a1765746bf5d1a100bf9e325.mp3",
      きょう: "https://cdn.sanity.io/files/ebw9h979/production/724f62a85bc702a44637b4f4e1a1f54f803e42fb.mp3",
      とうきょう: "https://cdn.sanity.io/files/ebw9h979/production/a38ee2c79627bf6ce202d4df808df5ef552d1d47.mp3",
      きって: "https://cdn.sanity.io/files/ebw9h979/production/b44ca90f964a12961e2253085b07f6c515e60e15.mp3",
      ずっと: "https://cdn.sanity.io/files/ebw9h979/production/6bb4c6dde816fd104631c61383d687a98f3eb07d.mp3",
      ちょっと: "https://cdn.sanity.io/files/ebw9h979/production/58d7f86936e88634600bf9b4286379f46016a418.mp3",
      ぎゅうにゅう: "https://cdn.sanity.io/files/ebw9h979/production/866774aae5d5e491f39af5964cfad5a157fe8c69.mp3",
      じゅう: "https://cdn.sanity.io/files/ebw9h979/production/97b069ab6ddf7fcc98521842313ed4fa3c193b65.mp3",
      りょうり: "https://cdn.sanity.io/files/ebw9h979/production/25425f11593d806ab1fa66bc85212548c411b9ef.mp3",
      おとうさん: "https://cdn.sanity.io/files/ebw9h979/production/af0536664a0f4c060e206544b236eebf0f05e44f.mp3",
      おかあさん: "https://cdn.sanity.io/files/ebw9h979/production/51b4ad933040d59ea59b0bc4f19150622465f2d3.mp3",
      でんしゃ: "https://cdn.sanity.io/files/ebw9h979/production/f4836f736c5603b75abf9a98bbb6978ea1b8e3d9.mp3",
      かいしゃ: "https://cdn.sanity.io/files/ebw9h979/production/abf365b014645e753d136ae929029e2ac70e9e1a.mp3"
    }
  },
  "can-you-read-these-5-japanese-words-vocabulary-set-16": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/301a5aa4fd8018b2f1446865077791ee332efd37.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 Seventy-one letters — and now they combine! A day out in Tokyo: gyouza, a dumpling, and kippu, a ticket! Let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/90aae07f48ea6d4a1fc588f59a2df09b7fe6fc66.mp3",
    thanksText:
      "Arigatou! You finished the Set 16 quiz 🎉 Fifteen combo words — from a dumpling to a beef bowl, words you'll actually say in Tokyo! Matane — see you in the next lesson!",
    wordAudio: {
      ぎょうざ: "https://cdn.sanity.io/files/ebw9h979/production/377d182b9c26cda9b32a988c7af5f35672ba0b8d.mp3",
      きっぷ: "https://cdn.sanity.io/files/ebw9h979/production/e5d368119854810898819893fedb0cde58bca29f.mp3",
      きゅうり: "https://cdn.sanity.io/files/ebw9h979/production/a3078a5edce40cc969aea3c87285fe7c349e3ed9.mp3",
      ちゃいろ: "https://cdn.sanity.io/files/ebw9h979/production/ae4c4ab1124e855d93f72be9a57cda9adb1ff797.mp3",
      しょくじ: "https://cdn.sanity.io/files/ebw9h979/production/602d45075abbc04a88be819a6c86a19ef491c2d0.mp3",
      ぼうし: "https://cdn.sanity.io/files/ebw9h979/production/e445be9f7fb3bb16c9e5c24fcd891ba24362ca1d.mp3",
      ぶどう: "https://cdn.sanity.io/files/ebw9h979/production/cf9bc35d64d7e1a32595536d1c8338561c4017a5.mp3",
      じゅぎょう: "https://cdn.sanity.io/files/ebw9h979/production/1a71e8ae51548d6176c1caea834dba6d21fa33a6.mp3",
      がっき: "https://cdn.sanity.io/files/ebw9h979/production/69f532bc18d8dbbfc416a2d7438a01909495a69c.mp3",
      まっすぐ: "https://cdn.sanity.io/files/ebw9h979/production/fd5510244c1979b18a61754b9fc42b7b79588904.mp3",
      じょうず: "https://cdn.sanity.io/files/ebw9h979/production/76dc60792361ac8709daa18081e050aa2881a727.mp3",
      ちょうど: "https://cdn.sanity.io/files/ebw9h979/production/5490d97e01aef306a1dbb85412475f701a360408.mp3",
      りょこう: "https://cdn.sanity.io/files/ebw9h979/production/6145906fb7f2805b29c6146f92bfae8ca3a1383d.mp3",
      ぎゅうどん: "https://cdn.sanity.io/files/ebw9h979/production/22aa51f44e3188b4954bc91e87ab3e3731e43493.mp3",
      おちゃ: "https://cdn.sanity.io/files/ebw9h979/production/bf4dcef5249a73fff32065e3b80a7a830dc51c13.mp3"
    }
  },
  "learn-katakana-vowels-a-i-u-e-o-katakana-lesson-1": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/203f3ca15f836983fc8a072b1bc6da643977f40c.mp3",
    welcomeText:
      "Hi, I'm Bholu! Hiragana is complete — and now a whole new script! Five katakana vowels, fifteen real words. Let's read them together. Ready?",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/eb52391f8cdc0b8a165167da3c21be8e2164f941.mp3",
    thanksText:
      "You did it — your first katakana words! Five vowels, and Course 2 is open. See you tomorrow!",
    wordAudio: {
      アイ: "https://cdn.sanity.io/files/ebw9h979/production/22ce6066f2bce93347f4252a2cfc65e77a38bcf2.mp3",
      イオ: "https://cdn.sanity.io/files/ebw9h979/production/341e4e441aed2657784b644f06a4d78d4c0356f5.mp3",
      ウエア: "https://cdn.sanity.io/files/ebw9h979/production/d4e2abba05d62cdb8962bd237305de37f042e2d7.mp3",
      エア: "https://cdn.sanity.io/files/ebw9h979/production/755a1f2900b1c90fcc900b65d1fc4e19a6965224.mp3",
      オイ: "https://cdn.sanity.io/files/ebw9h979/production/faebac31d9ca092b1fe9f3c5453e45eb37785bef.mp3",
      アア: "https://cdn.sanity.io/files/ebw9h979/production/aa1310b5842d1f662e7527a9d009c539851c42e7.mp3",
      イイ: "https://cdn.sanity.io/files/ebw9h979/production/e9e0a18c3c83e9ccfc80cad5ff9a5b010ab330f0.mp3",
      オオ: "https://cdn.sanity.io/files/ebw9h979/production/d541ddb7825fba8a553f80a4e73f3e9fcd997ec4.mp3",
      エエ: "https://cdn.sanity.io/files/ebw9h979/production/b246efc821ff5bd1e7175008a01c4548d0fa61d7.mp3",
      オイオイ: "https://cdn.sanity.io/files/ebw9h979/production/0c3c9e7ce953cbc002d2e504fabceacfbcab8d59.mp3",
      アオイ: "https://cdn.sanity.io/files/ebw9h979/production/31aa88bec5582dbe698e6bfcaf4fdae63bb0055e.mp3",
      アイアイ: "https://cdn.sanity.io/files/ebw9h979/production/59f8a6c338f3d377bc08245009465b0c11b95c21.mp3",
      イオウ: "https://cdn.sanity.io/files/ebw9h979/production/6b5eccd97159e08d360c887eaef10820262224ad.mp3",
      エイ: "https://cdn.sanity.io/files/ebw9h979/production/6f6c811c13038ff921bbbad8c3b139df84f052f5.mp3",
      イイエ: "https://cdn.sanity.io/files/ebw9h979/production/0a1496a7af914faa499a9842efaaf1d3f4485381.mp3"
    }
  },
  "learn-the-k-row-katakana-lesson-2": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/8540146be4d915b0155c52f558bd440d96b7b49e.mp3",
    welcomeText:
      "Hi, I'm Bholu! Ten katakana letters now — the vowels and the K-row! Fifteen real words, from station signs to cocoa. Let's read them together. Ready?",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/6655534d8258edc1103c73603d4e79c90731e198.mp3",
    thanksText:
      "You did it — the whole K-row! Five new letters, fifteen real words. See you tomorrow!",
    wordAudio: {
      カキ: "https://cdn.sanity.io/files/ebw9h979/production/7da9f8c0480f64e519b39c8963a617775e091939.mp3",
      キウイ: "https://cdn.sanity.io/files/ebw9h979/production/0d10e2d810af6c91f0651f6e96a603c826945fb2.mp3",
      クウキ: "https://cdn.sanity.io/files/ebw9h979/production/ad0fa413ca17519f6d6c0c44798d06c1e85ff42f.mp3",
      ケア: "https://cdn.sanity.io/files/ebw9h979/production/49bf3cfbd1142650286d380195d6171e02b75c3b.mp3",
      コイ: "https://cdn.sanity.io/files/ebw9h979/production/b17fc5afc86b66fb216ac0dc81fcc977aed0ba02.mp3",
      イカ: "https://cdn.sanity.io/files/ebw9h979/production/b7a5df7b23a5a215d44e6be98efad83dbfac2b8f.mp3",
      エキ: "https://cdn.sanity.io/files/ebw9h979/production/adfd9111d3e756f31c8b5213723dff98b5cea8ab.mp3",
      カイ: "https://cdn.sanity.io/files/ebw9h979/production/a9a32d4bf8c7c171c94b9672f84e1fdcdafb74b1.mp3",
      キク: "https://cdn.sanity.io/files/ebw9h979/production/4499d94293721b099af14bfeb280aa83d2ca3e04.mp3",
      コエ: "https://cdn.sanity.io/files/ebw9h979/production/8210445b3368b98a11596435baf0b0aab8e3bebd.mp3",
      キコウ: "https://cdn.sanity.io/files/ebw9h979/production/1425be5edd8cfde687f974845e46910aaa986909.mp3",
      コケ: "https://cdn.sanity.io/files/ebw9h979/production/adf8f5e7f6f9278e98a8ad01b1a8028f491a74da.mp3",
      カカオ: "https://cdn.sanity.io/files/ebw9h979/production/911f7365814f841c6386903c734d2bc4fc35c5d2.mp3",
      ココア: "https://cdn.sanity.io/files/ebw9h979/production/e4bcadfa8299d0ad410290be7ee4350eeb5bf385.mp3",
      キカイ: "https://cdn.sanity.io/files/ebw9h979/production/c56e387b61f7c9965e4d61745a857c1a2839cd2b.mp3"
    }
  },
  "can-you-read-these-5-katakana-words-vocabulary-set-2": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/7e4ab591d4b137a85972c972b98b71823e79271d.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 Eighty-one characters — and now the katakana make words! An autumn walk in Tokyo: aki, autumn, and uki, floating on a leaf! Let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/0544935759ae3dac45069ddca20558d5d5e7c40a.mp3",
    thanksText:
      "Arigatou! You finished the Set 2 quiz 🎉 Fifteen katakana words — from autumn to a silkworm, words you'll actually say in Tokyo! Matane — see you in the next lesson!",
    wordAudio: {
      アキ: "https://cdn.sanity.io/files/ebw9h979/production/7601ee20e5f8f438344b55e6243ab70247260021.mp3",
      アカ: "https://cdn.sanity.io/files/ebw9h979/production/2527d0610c7ea55955e7b6f7b61f1c79982e95dc.mp3",
      イケ: "https://cdn.sanity.io/files/ebw9h979/production/d3cff7c5e6e407febca7eae2e7362ee9d6625c3e.mp3",
      ウキ: "https://cdn.sanity.io/files/ebw9h979/production/1a233d028ad3bfc18b355ca7824fd084789dfdb1.mp3",
      オカ: "https://cdn.sanity.io/files/ebw9h979/production/b0c839cd1b70e47761b6329aa7308941f628b560.mp3",
      イキ: "https://cdn.sanity.io/files/ebw9h979/production/b11224f674802447b99ecc29f12fff62714490f2.mp3",
      ウエキ: "https://cdn.sanity.io/files/ebw9h979/production/93cdc49d7bb0e866ba6c4ced9db443b5d1fb22dd.mp3",
      オケ: "https://cdn.sanity.io/files/ebw9h979/production/e10c5ad9eb842812bb86759e972939441465531b.mp3",
      カク: "https://cdn.sanity.io/files/ebw9h979/production/78b315ab6910a2d0842b7af9e07a11e80bf9d71e.mp3",
      クキ: "https://cdn.sanity.io/files/ebw9h979/production/9e8ff9778ed6153bcc4af005aedafda4452857df.mp3",
      クコ: "https://cdn.sanity.io/files/ebw9h979/production/2f080050ec9fe119ecb643a8976ed1bf3cddf255.mp3",
      カイコ: "https://cdn.sanity.io/files/ebw9h979/production/28b176014778c04115152b97db1f5175c0e74827.mp3",
      キカク: "https://cdn.sanity.io/files/ebw9h979/production/5bfb59a12b24444135d1e52f42ac33a418f274a1.mp3",
      コク: "https://cdn.sanity.io/files/ebw9h979/production/cbe10e6e83572439aa58c3dfdb272731269720b3.mp3",
      コウカ: "https://cdn.sanity.io/files/ebw9h979/production/6cf2c16d389231938541ad6db6eeb5a2e2658aee.mp3"
    }
  },
  "learn-the-s-row-katakana-lesson-3": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/b8666d5b85275dce0aa401f060c139018f9a07fd.mp3",
    welcomeText:
      "Hi, I'm Bholu! Fifteen katakana letters now — the vowels, the K-row and the S-row! Fifteen real words, from a rhino to a watermelon. Let's read them together. Ready?",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/25b9783784040fdddfacb560e4f8105e9a94a8cf.mp3",
    thanksText:
      "You did it — the whole S-row! Five new letters, fifteen real words. See you tomorrow!",
    wordAudio: {
      サイ: "https://cdn.sanity.io/files/ebw9h979/production/3455c680d6f9aa0a07a2b272213a8b1b53866537.mp3",
      シカ: "https://cdn.sanity.io/files/ebw9h979/production/a7eb7ae3ec2bd064d2b461574500addee02170c0.mp3",
      スイカ: "https://cdn.sanity.io/files/ebw9h979/production/d3e80bbd1413903bb164c3f6100b1b695bc3b66b.mp3",
      セカイ: "https://cdn.sanity.io/files/ebw9h979/production/6766014d52f0e9c2c15cd2ecf498a6fed55f0296.mp3",
      ソコ: "https://cdn.sanity.io/files/ebw9h979/production/6ebb72890bec8fa4a39c3b5f27ce77bd7256bce3.mp3",
      アサ: "https://cdn.sanity.io/files/ebw9h979/production/d8bd2ac3df1aab7dc6d93473a51d899a6385cd13.mp3",
      イシ: "https://cdn.sanity.io/files/ebw9h979/production/a095f09a297f753b4027310f02c390216abf5c72.mp3",
      ウシ: "https://cdn.sanity.io/files/ebw9h979/production/6327b65c68b42631e9e8ae2b61ebae61efbe5ce0.mp3",
      エサ: "https://cdn.sanity.io/files/ebw9h979/production/6f1114698c5b8382f1811eaaa191a7f4a0d5e8b3.mp3",
      オカシ: "https://cdn.sanity.io/files/ebw9h979/production/1ae610a21bbb111a220a90ff98f46f6c0d410c9f.mp3",
      カサ: "https://cdn.sanity.io/files/ebw9h979/production/f2acc425621c99d00aa7ca465224156524815b9d.mp3",
      キセキ: "https://cdn.sanity.io/files/ebw9h979/production/2ef5a22db5294cba67ed39f851fbcd235c2b65de.mp3",
      クサ: "https://cdn.sanity.io/files/ebw9h979/production/dacc28a57a9e4b6453c2aded63a5fc85f62e1be5.mp3",
      ケイコ: "https://cdn.sanity.io/files/ebw9h979/production/711b44ad8fb4d7bfbb6c21c6a67f31004c6b4da6.mp3",
      コシ: "https://cdn.sanity.io/files/ebw9h979/production/96ea19e8afe88e5d33ddef4a03e1d8bec2087ea4.mp3"
    }
  },
  "can-you-read-these-5-katakana-words-vocabulary-set-3": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio: "https://cdn.sanity.io/files/ebw9h979/production/c1ab37a032140247d8c3a0d36d0185393f794e3c.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 Eighty-six characters — fifteen katakana now! Sushi lunch today: sushi, and oishii, delicious! Let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio: "https://cdn.sanity.io/files/ebw9h979/production/828781cc19e87ab566a8b84ad6ce6f5272f7f876.mp3",
    thanksText:
      "Arigatou! You finished the Set 3 quiz 🎉 Fifteen katakana words — from sushi to a correct answer! Matane — see you in the next lesson!",
    wordAudio: {
      スシ: "https://cdn.sanity.io/files/ebw9h979/production/308b5f74ec336fe80162ad7458eca3428cd8311a.mp3",
      サケ: "https://cdn.sanity.io/files/ebw9h979/production/ccb8bce1ab717157eb0170ef945f89d3df57f47b.mp3",
      オオキイ: "https://cdn.sanity.io/files/ebw9h979/production/30c82e398aa5809e91b0a225e2fb910ae6c819a2.mp3",
      オイシイ: "https://cdn.sanity.io/files/ebw9h979/production/6f7eb5544921188ddda60c812e5555653c566701.mp3",
      アイス: "https://cdn.sanity.io/files/ebw9h979/production/a1ddfe542bfa00ec3cadc793972a9c5bbf9d48e5.mp3",
      シオ: "https://cdn.sanity.io/files/ebw9h979/production/752490636c24e64a9c5549caf805411d3d028804.mp3",
      シソ: "https://cdn.sanity.io/files/ebw9h979/production/def32abecb955512cc088d801e1978dac4cc6307.mp3",
      セキ: "https://cdn.sanity.io/files/ebw9h979/production/ddef2190d52857dc9be363419a8540c4fd0763b9.mp3",
      アカイ: "https://cdn.sanity.io/files/ebw9h979/production/e9636e78c98776a95a8df7b049d8e73a886bf1ee.mp3",
      アオ: "https://cdn.sanity.io/files/ebw9h979/production/8369450ebc530cfb8f41f61841e50c9c7fadea46.mp3",
      スカイ: "https://cdn.sanity.io/files/ebw9h979/production/a93aaf3f16c7d07a6c62bddae21a464e43800124.mp3",
      セイカイ: "https://cdn.sanity.io/files/ebw9h979/production/ebebd2becd40ad67180f7af70e3af397268ef877.mp3",
      ウソ: "https://cdn.sanity.io/files/ebw9h979/production/60c874c0f7a558b8bdd2ffb83adcbf9bbeb3c0d1.mp3",
      アセ: "https://cdn.sanity.io/files/ebw9h979/production/e014c7533c71ff8a51acd812fa3a86d974deb131.mp3",
      ケサ: "https://cdn.sanity.io/files/ebw9h979/production/1a4d4cf068de61be1abc40096fd0922d63ce8af6.mp3"
    }
  },
  "learn-the-t-row-katakana-lesson-4": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/38e86f8f5a41f38acde93b102022b2435f5b196c.mp3",
    welcomeText:
      "Hi, I'm Bholu! Twenty katakana letters now — the vowels, the K-row, the S-row and the T-row! Fifteen real words, from a taiko drum to the moon. Careful — chi and tsu are pattern-breakers! Let's read them together. Ready?",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/23734aa2b99023a41a2ff76fe404ebe53bef30a6.mp3",
    thanksText:
      "You did it — the whole T-row! Five new letters, two pattern-breakers tamed, fifteen real words. See you tomorrow!",
    wordAudio: {
      タイコ: "https://cdn.sanity.io/files/ebw9h979/production/c12df85e8d9fb7bd90edf8c9a96b9a860e5e19f9.mp3",
      チイサイ: "https://cdn.sanity.io/files/ebw9h979/production/b420e7a73458e562b6af63594211fb6e208d30a3.mp3",
      ツキ: "https://cdn.sanity.io/files/ebw9h979/production/0f72ef338655138760a96348694b5d9893035fcb.mp3",
      テスト: "https://cdn.sanity.io/files/ebw9h979/production/b4fa3ac1ae19f179c9907e1414ab7b86737230bc.mp3",
      トケイ: "https://cdn.sanity.io/files/ebw9h979/production/227113d1f38050ccd9ae8834178d1274ca6cf35b.mp3",
      アウト: "https://cdn.sanity.io/files/ebw9h979/production/874215697ed9277a037546c4ba1b9ccb82b13687.mp3",
      エイト: "https://cdn.sanity.io/files/ebw9h979/production/d27a5f52f49a807808cf64cbfe12966e1585ca09.mp3",
      オタク: "https://cdn.sanity.io/files/ebw9h979/production/8591e3ac209efbd6c37c773fa69589a054b2bfdc.mp3",
      タスク: "https://cdn.sanity.io/files/ebw9h979/production/cc1f0d8bb54da19e061df86ed6966d099cccd185.mp3",
      サイト: "https://cdn.sanity.io/files/ebw9h979/production/67da1a10f13d224ab1fea5f21693fd856bdd6a4a.mp3",
      テキスト: "https://cdn.sanity.io/files/ebw9h979/production/fc30ad8cabdd8b216969c22ac9ab7099cd5a437f.mp3",
      タイツ: "https://cdn.sanity.io/files/ebw9h979/production/1bd28c598386deb833a5bb4e8c3093e164d00b50.mp3",
      アクセス: "https://cdn.sanity.io/files/ebw9h979/production/f12883cc582f54ba75451a6cbfa461d3078da7a2.mp3",
      アツイ: "https://cdn.sanity.io/files/ebw9h979/production/db425a3ef6435c40006c26aab936ac72edfb8d5b.mp3",
      コタツ: "https://cdn.sanity.io/files/ebw9h979/production/127d7f22d5968957982e9acda4938edca60da05a.mp3"
    }
  },
  "can-you-read-these-5-katakana-words-vocabulary-set-4": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio: "https://cdn.sanity.io/files/ebw9h979/production/8023839dbeb75af2ba998cbbd00ac7e1dc9c0572.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 Ninety-one characters — twenty katakana now! Warm snack today: tako, the octopus, and atatakai, warm! Let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio: "https://cdn.sanity.io/files/ebw9h979/production/d54d350b1322135b3d47460ec07b2657bf9e6969.mp3",
    thanksText:
      "Arigatou! You finished the Set 4 quiz 🎉 Fifteen katakana words — from a warm octopus to here and there! Matane — see you in the next lesson!",
    wordAudio: {
      アタタカイ: "https://cdn.sanity.io/files/ebw9h979/production/5481f043e665d01967b41ea23c5542e8268a532e.mp3",
      タコ: "https://cdn.sanity.io/files/ebw9h979/production/0d21640829af51cec595f6ccc948cbf501dcc01a.mp3",
      スコシ: "https://cdn.sanity.io/files/ebw9h979/production/9d72072db405f091aac04ea7d95abe6fbf0642d4.mp3",
      チカイ: "https://cdn.sanity.io/files/ebw9h979/production/6b115330993ca85850852b5b352437a09ddfa5e6.mp3",
      トオイ: "https://cdn.sanity.io/files/ebw9h979/production/3c102b49c17cefde4cb2c90c445c83a56e03678b.mp3",
      カタイ: "https://cdn.sanity.io/files/ebw9h979/production/a774fcf95af94285cf8d07572994cd8b7d71c279.mp3",
      タカイ: "https://cdn.sanity.io/files/ebw9h979/production/47df6799f33f8531ccae3b58c5c9e12e6aa1ea8e.mp3",
      テツ: "https://cdn.sanity.io/files/ebw9h979/production/82bdefd94dc1f862345a72c39c68b6d91acd4e6b.mp3",
      ツチ: "https://cdn.sanity.io/files/ebw9h979/production/6e64978984edb1ef6c3b741f445c9d2ccdfda55d.mp3",
      トキ: "https://cdn.sanity.io/files/ebw9h979/production/1b92dc3697ebcbe512d819fb3f39a37d4c6de1bb.mp3",
      トシ: "https://cdn.sanity.io/files/ebw9h979/production/25da62e1ed65a56dc162e51ea1715e70703a88cb.mp3",
      カチ: "https://cdn.sanity.io/files/ebw9h979/production/6b2be38394a0023c2d321c6d35d7f9c49d0fb4dd.mp3",
      アチコチ: "https://cdn.sanity.io/files/ebw9h979/production/94415dc839d6e31a8d06a777ea3c50fb1c5137b4.mp3",
      タテ: "https://cdn.sanity.io/files/ebw9h979/production/44f906a8c761e46e4256d11cdbe674032faa5056.mp3",
      ソト: "https://cdn.sanity.io/files/ebw9h979/production/27c924c355e0cf26b9e5b311c83e9d5a0b9da305.mp3"
    }
  },
  "learn-the-n-row-katakana-lesson-5": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/ad9f86518ec45dc82c269b6363cb21bdca1415f9.mp3",
    welcomeText:
      "Hi, I'm Bholu! Twenty-five katakana letters now — the vowels, the K-row, the S-row, the T-row and the N-row! Fifteen real words, from a cat to a crab. No pattern-breakers this time — and word fifteen is a surprise! Let's read them together. Ready?",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/997801a901bd4df598114fce1fe4eae5c0e4121c.mp3",
    thanksText:
      "You did it — the whole N-row! Five new letters, no pattern-breakers, fifteen real words — and you read katakana itself! See you tomorrow!",
    wordAudio: {
      ナス: "https://cdn.sanity.io/files/ebw9h979/production/b2a3720e1b07141125dbdb3af09734fc0eeb276d.mp3",
      ニク: "https://cdn.sanity.io/files/ebw9h979/production/5c8cd78cd330960a140c8261f5f95f47d75f2850.mp3",
      ヌノ: "https://cdn.sanity.io/files/ebw9h979/production/18ec60feb4b2442a84caa235c89b139d666dc63f.mp3",
      ネコ: "https://cdn.sanity.io/files/ebw9h979/production/4ae3a4ad14e21e364c458a2f918eedab0bb49ad9.mp3",
      ノウ: "https://cdn.sanity.io/files/ebw9h979/production/05a41d618ca80ae119e670c1e84609a4cde4e12f.mp3",
      ナツ: "https://cdn.sanity.io/files/ebw9h979/production/363c09ab72019fa92f34b458b8c78b5961571cb2.mp3",
      カニ: "https://cdn.sanity.io/files/ebw9h979/production/2a41900031bc8682fcf21a9d255e3e132a50f241.mp3",
      サカナ: "https://cdn.sanity.io/files/ebw9h979/production/3218fc1461840c62d8c5a00dcb19147e9649a76f.mp3",
      キノコ: "https://cdn.sanity.io/files/ebw9h979/production/7007e64a0424875b92e89f46d3c2ff33282d07f3.mp3",
      タネ: "https://cdn.sanity.io/files/ebw9h979/production/60726110ad698d7efe36ee5e076d26171ef711a5.mp3",
      スナ: "https://cdn.sanity.io/files/ebw9h979/production/eb99705827a43ca492ea1e51109866d45a72a7f6.mp3",
      ツノ: "https://cdn.sanity.io/files/ebw9h979/production/3f021fe1af05c0055c3c669bda743b5598a28d6a.mp3",
      ナニ: "https://cdn.sanity.io/files/ebw9h979/production/6d16b4bab6db826f765134b68924b1e0c9fd0d01.mp3",
      ニシ: "https://cdn.sanity.io/files/ebw9h979/production/259d8b2df4c0120fd7e61cf91ddb62101da7b006.mp3",
      カタカナ: "https://cdn.sanity.io/files/ebw9h979/production/8da9b361ebb3fb23fc9987fa54e731fed08b5b04.mp3"
    }
  },
  "can-you-read-these-5-katakana-words-vocabulary-set-5": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/50a13f17e1d5afe9fca55f59d8b6ca4aeb1384ad.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 Ninety-six characters — twenty-five katakana now! Dress-up today: nekutai, a necktie, and naisu, nice! Let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/e0598bd95c72cb070dabaac027367ad216fb82bc.mp3",
    thanksText:
      "Arigatou! You finished the Set 5 quiz 🎉 Fifteen katakana words — from a necktie to a big smile! Matane — see you in the next lesson!",
    wordAudio: {
      ネクタイ: "https://cdn.sanity.io/files/ebw9h979/production/87201fb65eb19627a387a9caf791d50716f2ddbc.mp3",
      ナイス: "https://cdn.sanity.io/files/ebw9h979/production/4ed8faf56bbe80279edded6671e69b0ab4cb9ee5.mp3",
      ニコニコ: "https://cdn.sanity.io/files/ebw9h979/production/6b09f1d27058936de39f7cc9cc413fc5418b3731.mp3",
      オナカ: "https://cdn.sanity.io/files/ebw9h979/production/c45c05fe92fae0deb9a6e133f4d227b13451495e.mp3",
      ナイト: "https://cdn.sanity.io/files/ebw9h979/production/9a419977a1685b2a03be314d11a3d9f8637ab8c0.mp3",
      ネツ: "https://cdn.sanity.io/files/ebw9h979/production/0f77fab3d099a036e021a1d6d3f04bbb1fb8ff8a.mp3",
      ナカ: "https://cdn.sanity.io/files/ebw9h979/production/693131952471f362e21f6ccd4dd3571389029827.mp3",
      オニ: "https://cdn.sanity.io/files/ebw9h979/production/3bc9b6af0401022b7a7139c2f79a3b5eef7d1647.mp3",
      アナ: "https://cdn.sanity.io/files/ebw9h979/production/8a0947a916c289b31cd5b991cf447e450b92cb27.mp3",
      タナ: "https://cdn.sanity.io/files/ebw9h979/production/d7ed64bd9d24a9c5ff2373edfa94e47eed43ae00.mp3",
      イナカ: "https://cdn.sanity.io/files/ebw9h979/production/4c5b46db8be95c4d473d6aaf26ea38a99219ec37.mp3",
      ニオイ: "https://cdn.sanity.io/files/ebw9h979/production/df32bd1c8cc02e0a4afb0fb6ec46ed7442b0015c.mp3",
      ナオス: "https://cdn.sanity.io/files/ebw9h979/production/337d1465fdb1c74389c465896e44341fb847898b.mp3",
      ノコス: "https://cdn.sanity.io/files/ebw9h979/production/69a3016f7b25e83b6921f360fffe38b9c389c91d.mp3",
      ナニカ: "https://cdn.sanity.io/files/ebw9h979/production/ed97a34787c6e1bcb9b3d77ebec1ed0160866ae7.mp3"
    }
  },
  "learn-the-h-row-katakana-lesson-6": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/b90f80975e059099d1e77ced0d298a5e73a75234.mp3",
    welcomeText:
      "Hi, I'm Bholu! Thirty katakana letters now — the vowels, the K-row, the S-row, the T-row, the N-row and the H-row! Fifteen real words, from a box to a broom. One pattern-breaker — fu, not hu! Let's read them together. Ready?",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/ab6078d166ab99148f9bcc5cf5a2e2add43eb372.mp3",
    thanksText:
      "You did it — the whole H-row! Five new letters, one pattern-breaker, fifteen real words — fu, not hu! See you tomorrow!",
    wordAudio: {
      ハコ: "https://cdn.sanity.io/files/ebw9h979/production/675e5f71f721df5f2aa4fba9a4897df2ca17b6f1.mp3",
      ヒト: "https://cdn.sanity.io/files/ebw9h979/production/68dcf51a23edb35abf0581dc67ef97ada9a2fc5c.mp3",
      フネ: "https://cdn.sanity.io/files/ebw9h979/production/1ea515ced4b74a52d574bdd7d36adf87fe017d31.mp3",
      ヘソ: "https://cdn.sanity.io/files/ebw9h979/production/1036c782fc7ca3a7608ba79146c2324b1fff3eed.mp3",
      ホシ: "https://cdn.sanity.io/files/ebw9h979/production/052560c9a97c0dd99f21607b021cdc663d1a7ca5.mp3",
      ハナ: "https://cdn.sanity.io/files/ebw9h979/production/7f1c440731c706afbde4c24d231a4d979a8e0eb2.mp3",
      ハシ: "https://cdn.sanity.io/files/ebw9h979/production/ba9b00f6a7108f0cfdbda7c41660a83c16e60db7.mp3",
      ヒナ: "https://cdn.sanity.io/files/ebw9h979/production/a37b8504bef82825e2b2ec8496704aa42fcb9711.mp3",
      フタ: "https://cdn.sanity.io/files/ebw9h979/production/4b019ee5e1611eb3bdf8e034c5a90fac33bf533f.mp3",
      フク: "https://cdn.sanity.io/files/ebw9h979/production/e3bf57c01a18610478863457e54e345686eb83b5.mp3",
      ヘタ: "https://cdn.sanity.io/files/ebw9h979/production/de22d963ae0076a84f98c4ab2834a06b338979ea.mp3",
      ホネ: "https://cdn.sanity.io/files/ebw9h979/production/cc07ac8ddabbb7b129a0507ba99baf68747eb5f3.mp3",
      ホホ: "https://cdn.sanity.io/files/ebw9h979/production/716cd44fca7df35d6f05c2a54bef40a67e93233c.mp3",
      ハハ: "https://cdn.sanity.io/files/ebw9h979/production/e5c8c0f497f2788ee451c81d74088c075219044a.mp3",
      ホウキ: "https://cdn.sanity.io/files/ebw9h979/production/26c63688a5e8dd018ef2c2161d0618bab6635ede.mp3"
    }
  },
  "can-you-read-these-5-katakana-words-vocabulary-set-6": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/9d5396e90e824fb6eb815873e84970eeaf756ec2.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 One hundred and one characters — thirty katakana now! Day out today: hato, a pigeon, and hotate, a scallop! Let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/8d1c85c3ed6f9bd463655ca1930d471c039a2670.mp3",
    thanksText:
      "Arigatou! You finished the Set 6 quiz 🎉 Fifteen katakana words — from a pigeon to a scallop! Matane — see you in the next lesson!",
    wordAudio: {
      ハト: "https://cdn.sanity.io/files/ebw9h979/production/ae67a71bff19230e37bc6bff523f1e7ddfbf40f7.mp3",
      ヒサシ: "https://cdn.sanity.io/files/ebw9h979/production/757ea973a0abb582986324ba0e6e60d6cf90a700.mp3",
      フエ: "https://cdn.sanity.io/files/ebw9h979/production/b428aa43f450fd1e12a424baa9bd595c48572cac.mp3",
      ヘア: "https://cdn.sanity.io/files/ebw9h979/production/4b47b0f9356b737edb3a15a0a13fbcb2268f9197.mp3",
      ホタテ: "https://cdn.sanity.io/files/ebw9h979/production/277261de334432d2681520cfad568790fccdaf73.mp3",
      ハエ: "https://cdn.sanity.io/files/ebw9h979/production/6dd902746610bcc780cfbc1c9f3c4d3297697610.mp3",
      ヒフ: "https://cdn.sanity.io/files/ebw9h979/production/b98d8de5b7b0e2f8b92a15010c2c064d69ed6522.mp3",
      ハウス: "https://cdn.sanity.io/files/ebw9h979/production/0eef8dd65277fbfdae6c916b7ae599557e40bde6.mp3",
      ヒタイ: "https://cdn.sanity.io/files/ebw9h979/production/3f749b0b9ca116b22dd57471bf43c931e5feb27c.mp3",
      フカイ: "https://cdn.sanity.io/files/ebw9h979/production/fe49ad1ec505fd78db986129371db2f120145907.mp3",
      ヘイキ: "https://cdn.sanity.io/files/ebw9h979/production/b22155d0d5e001e9a61b8e7cf128bd7e0393caca.mp3",
      ホソイ: "https://cdn.sanity.io/files/ebw9h979/production/55a19280acc7cd2db8a9c6a9176b91075c0521bb.mp3",
      ハイ: "https://cdn.sanity.io/files/ebw9h979/production/62676a1a574320303b96a39c1dcdc03a7d2d21e5.mp3",
      ヒクイ: "https://cdn.sanity.io/files/ebw9h979/production/b3434a186c3dfbf0f137239df0d46845a3ab6617.mp3",
      フサフサ: "https://cdn.sanity.io/files/ebw9h979/production/d74b35d04e653f82ebcc6bdaed85bf3d4cc0d868.mp3"
    }
  },
  "learn-the-m-row-katakana-lesson-7": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/ca785fce04b8808ade20b926f689b97ca78fa8b8.mp3",
    welcomeText:
      "Hi, I'm Bholu! Thirty-five katakana letters now — the vowels, the K-row, the S-row, the T-row, the N-row, the H-row and the M-row! Fifteen real words, from a town to a rice cake. No pattern-breaker this time! Let's read them together. Ready?",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/021b1ec22dab27b78655e24d670bad2ffea5b89d.mp3",
    thanksText:
      "You did it — the whole M-row! Five new letters, no pattern-breaker, fifteen real words — ma, mi, mu, me, mo! See you tomorrow!",
    wordAudio: {
      マチ: "https://cdn.sanity.io/files/ebw9h979/production/bf92a2531fc98829ef16cea8b941893829a678ee.mp3",
      ミミ: "https://cdn.sanity.io/files/ebw9h979/production/5b87d2209e7cbbfb59d2b4055d14d5e0a5c17191.mp3",
      ムシ: "https://cdn.sanity.io/files/ebw9h979/production/ff4f220e11558206778c4d006a80e1e6175bbd3f.mp3",
      メモ: "https://cdn.sanity.io/files/ebw9h979/production/68648cf46e857facfa8a794c4ace43c7ee6d7196.mp3",
      モモ: "https://cdn.sanity.io/files/ebw9h979/production/351982febb69c9029ea02cb679396d97e85bfd35.mp3",
      マメ: "https://cdn.sanity.io/files/ebw9h979/production/8e82e2629ac081eab453fcf699ae370b33bb48e7.mp3",
      マウス: "https://cdn.sanity.io/files/ebw9h979/production/c5ce1ffa329b5600cdbdc1b95ca5d25a2786cdc8.mp3",
      ミチ: "https://cdn.sanity.io/files/ebw9h979/production/4a484b5a39eb83436b8a6b2c39534cb08c353a34.mp3",
      ミセ: "https://cdn.sanity.io/files/ebw9h979/production/23e897d1aa1e35eccf65ff2e4ef7cfe925a954a1.mp3",
      ムネ: "https://cdn.sanity.io/files/ebw9h979/production/ce5275d17262e2536870cdcf22dcdec542a277d0.mp3",
      ムスコ: "https://cdn.sanity.io/files/ebw9h979/production/3303f495fe476a339ef84b89283bb6a89435be7a.mp3",
      メシ: "https://cdn.sanity.io/files/ebw9h979/production/5264d66283c3cf02618cc9e60f6446710aca9d32.mp3",
      メカ: "https://cdn.sanity.io/files/ebw9h979/production/85fcd44568d5ece67073e63d309ad89617807cc1.mp3",
      モノ: "https://cdn.sanity.io/files/ebw9h979/production/dff91c477f8d78f1c62de8d88bb0e95aff69c93f.mp3",
      モチ: "https://cdn.sanity.io/files/ebw9h979/production/b5b819e3d104948248a871f5bdc151e7020abb14.mp3"
    }
  },
  "can-you-read-these-5-katakana-words-vocabulary-set-7": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/17bad93979cd1ef6ad1d856eda0894292e8d59a2.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 One hundred and six characters — thirty-five katakana now! Story time today: mama, and miso soup! Let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/c885b2ecc0a06b44e0353304affd0efd7873b3f7.mp3",
    thanksText:
      "Arigatou! You finished the Set 7 quiz 🎉 Fifteen katakana words — from Mama to a long-ago story! Matane — see you in the next lesson!",
    wordAudio: {
      ママ: "https://cdn.sanity.io/files/ebw9h979/production/5f2c312c35a82e7e1a994c8846f3b5d134fc24e8.mp3",
      ミソ: "https://cdn.sanity.io/files/ebw9h979/production/437f7db686d71846c61ec5847bee77608f654c2f.mp3",
      ムカシ: "https://cdn.sanity.io/files/ebw9h979/production/e83865e21a961eace6a8bc92c3bc7faa23e1876e.mp3",
      メ: "https://cdn.sanity.io/files/ebw9h979/production/3a70407b64b03ecf66510bed1e9bc416e3e6bc9d.mp3",
      モト: "https://cdn.sanity.io/files/ebw9h979/production/bd6b93483b6493dfc26b116d95b7575fbd589427.mp3",
      マスク: "https://cdn.sanity.io/files/ebw9h979/production/de20d59b0b51232625163ab5115078ceb7e8ac16.mp3",
      マホウ: "https://cdn.sanity.io/files/ebw9h979/production/720671a1422fdf8f5038ee8315eab870694b3724.mp3",
      ミニ: "https://cdn.sanity.io/files/ebw9h979/production/fd243867404de79c6d9b38859a0b37906fe027e1.mp3",
      ミツ: "https://cdn.sanity.io/files/ebw9h979/production/73791afc68dc3ee03e8e69e8b4b3490535514328.mp3",
      ムスメ: "https://cdn.sanity.io/files/ebw9h979/production/91f22297cfe92af7eb309897bde6225a095e6886.mp3",
      ムコ: "https://cdn.sanity.io/files/ebw9h979/production/a228cffa93f63ce5ea7388ef716b90291a60b54b.mp3",
      メス: "https://cdn.sanity.io/files/ebw9h979/production/ad339b99423ecc5276324c13dd36004cfb7921bb.mp3",
      メイ: "https://cdn.sanity.io/files/ebw9h979/production/3d707a7f7d724669b91256aec787be7d2f017569.mp3",
      モウ: "https://cdn.sanity.io/files/ebw9h979/production/24622a18c5389d7144a54a325481358799a9482c.mp3",
      モミ: "https://cdn.sanity.io/files/ebw9h979/production/29296262dd6a6c608b5b7ba074187394688351b8.mp3"
    }
  },
  "learn-the-y-row-katakana-lesson-8": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/b9e9ae4e42d6fbe1f8eecc2d17beef81a7a42213.mp3",
    welcomeText:
      "Hi, I'm Bholu! Thirty-eight katakana letters now — the vowels, the K-row, the S-row, the T-row, the N-row, the H-row, the M-row and the Y-row! Only three new letters — no yi, no ye! Fifteen real words, from a mountain to a reservation. Let's read them together. Ready?",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/69123784f30b71eed950da0f9b46c8f3296fceb2.mp3",
    thanksText:
      "You did it — the whole Y-row! Three new letters, fifteen real words — ya, yu, yo! See you tomorrow!",
    wordAudio: {
      ヤマ: "https://cdn.sanity.io/files/ebw9h979/production/3e57f3c8cc39cf20a72b36a722c792de8cb97689.mp3",
      ユキ: "https://cdn.sanity.io/files/ebw9h979/production/86cc2d865fb5baf42a3b42e84257909921619df6.mp3",
      ヨコ: "https://cdn.sanity.io/files/ebw9h979/production/4c838e6e82bcee88a1f00af4f3424b618562ddef.mp3",
      ヤサイ: "https://cdn.sanity.io/files/ebw9h979/production/1fc07689582abfc6424bdae8f8dc42b6bdfa4d81.mp3",
      ヤスイ: "https://cdn.sanity.io/files/ebw9h979/production/22c2311f5f078af2454988332ac41ef5652e8563.mp3",
      ヤスミ: "https://cdn.sanity.io/files/ebw9h979/production/6d705b7a744b7992f56717f7c1b10cd5aa947e71.mp3",
      ヤネ: "https://cdn.sanity.io/files/ebw9h979/production/866e475bbf45968f7d35ec695e05699534497535.mp3",
      ユメ: "https://cdn.sanity.io/files/ebw9h979/production/4f02fb2fc7a163f2af85df5b39f7e43bceefc702.mp3",
      ユカ: "https://cdn.sanity.io/files/ebw9h979/production/08cb556e04ceb536afcca9cc27b4cec9b0796552.mp3",
      ユミ: "https://cdn.sanity.io/files/ebw9h979/production/486a14f4326d23f4ec9d50f63a35dc618667281d.mp3",
      ユウキ: "https://cdn.sanity.io/files/ebw9h979/production/9974416d86a6de15eeb6ce8f7fffcb14aecc4ead.mp3",
      ヨイ: "https://cdn.sanity.io/files/ebw9h979/production/d3e854c7372f86a1001628eae76efd66935d5f02.mp3",
      ヨム: "https://cdn.sanity.io/files/ebw9h979/production/c42a18c663cc5d494ce574cc3f21604d6adf0f0a.mp3",
      ヨソ: "https://cdn.sanity.io/files/ebw9h979/production/54d08e1829ba066d6ccd00fd8b048cb0331b6b08.mp3",
      ヨヤク: "https://cdn.sanity.io/files/ebw9h979/production/901b703278fbcdca17e599fda6b3e663f6a383a7.mp3"
    }
  },
  "can-you-read-these-5-katakana-words-vocabulary-set-8": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/6b434e56663e91a348827db947a715ac34663aae.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 One hundred and nine characters — thirty-eight katakana now! Welcome to Japan today: a summer kimono, and midnight! Let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/d21b0f200a82a7d716a650d95611e57e2da4e830.mp3",
    thanksText:
      "Arigatou! You finished the Set 8 quiz 🎉 Fifteen katakana words — from welcome to midnight! Matane — see you in the next lesson!",
    wordAudio: {
      ヨウコソ: "https://cdn.sanity.io/files/ebw9h979/production/670d1fce6dc552bb60b5b6d134a5304a7d129067.mp3",
      ユカタ: "https://cdn.sanity.io/files/ebw9h979/production/57dba00cf946d3299f142693d007d2d13acea771.mp3",
      ヤオヤ: "https://cdn.sanity.io/files/ebw9h979/production/d6947fa9d1137340a9f0f4b29430ea63771e9c75.mp3",
      ヨナカ: "https://cdn.sanity.io/files/ebw9h979/production/440c282bc345a110b80a453b87fccfaf6703fff7.mp3",
      ヤシ: "https://cdn.sanity.io/files/ebw9h979/production/e299e9b0adece67b6f653925c04ba1219dd5f2c5.mp3",
      ヤミ: "https://cdn.sanity.io/files/ebw9h979/production/86279f45a92e875c8fef85bf2ae12c6c86019e2f.mp3",
      ヤマイ: "https://cdn.sanity.io/files/ebw9h979/production/14a99191cb02c93cb59427daddebbb77e0675d34.mp3",
      ユウメイ: "https://cdn.sanity.io/files/ebw9h979/production/49131268550ab4eca4040ef1fb8f4fa2873ea5f2.mp3",
      ユウヒ: "https://cdn.sanity.io/files/ebw9h979/production/4e3c54d63273cb5c3d080df59d63bd493ae5271c.mp3",
      ユキミ: "https://cdn.sanity.io/files/ebw9h979/production/e65b02b91308c7a47436b912c60f60526689d799.mp3",
      ヨウフク: "https://cdn.sanity.io/files/ebw9h979/production/600b7b1e75504b459e527c2ef0561dbbc9985afd.mp3",
      ヨメ: "https://cdn.sanity.io/files/ebw9h979/production/c66cb7c9e65ba415949c9d603c75034fbc11db8d.mp3",
      ヨソウ: "https://cdn.sanity.io/files/ebw9h979/production/40190fd34e52167bd0b41aadbd5f1a254c202132.mp3",
      ヨケイ: "https://cdn.sanity.io/files/ebw9h979/production/59eb9a523fcaad2e30f3b050937c26b1c311ed9d.mp3",
      ヨク: "https://cdn.sanity.io/files/ebw9h979/production/af3f868f6b8f80d3298710e0d70237ba49299778.mp3"
    }
  },
  "learn-the-r-row-katakana-lesson-9": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/e99d1865b165990f660360eebd67d95baf9a5a2a.mp3",
    welcomeText:
      "Hi, I'm Bholu! Forty-three katakana letters now — the vowels, the K-row, the S-row, the T-row, the N-row, the H-row, the M-row, the Y-row and the R-row! One quick tongue tap — never the English R! Fifteen real words, from rice to a candle. Let's read them together. Ready?",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/343c5f5984efa97b38808a0c70af0aea38124ce5.mp3",
    thanksText:
      "You did it — the whole R-row! Five new letters, fifteen real words — ra, ri, ru, re, ro! See you tomorrow!",
    wordAudio: {
      ライス: "https://cdn.sanity.io/files/ebw9h979/production/46e173be3497a323a36c48802db44188ddad3ed9.mp3",
      リス: "https://cdn.sanity.io/files/ebw9h979/production/a704b69477e03aa5ab098bfffd7717aa52980ae9.mp3",
      ルス: "https://cdn.sanity.io/files/ebw9h979/production/378d307c31d8cb48ff23a68ca199bf268be8d219.mp3",
      レタス: "https://cdn.sanity.io/files/ebw9h979/production/5005564677b663bf312c25a4f3344777d0a651f8.mp3",
      ロク: "https://cdn.sanity.io/files/ebw9h979/production/92990c407579fe76743f2741b9fff4856ac3e94b.mp3",
      ライチ: "https://cdn.sanity.io/files/ebw9h979/production/ebeb68f8c237360013783cbe532930a90e9bfcd8.mp3",
      ライト: "https://cdn.sanity.io/files/ebw9h979/production/11f52270ec6028dd7954dc5abd081a0938c31bbb.mp3",
      リカ: "https://cdn.sanity.io/files/ebw9h979/production/ed1f1638047280942bb58b6d2dd824c99734c0a9.mp3",
      リク: "https://cdn.sanity.io/files/ebw9h979/production/9b6ef1e560628876e55880e924ecaebf48575c1a.mp3",
      ルリ: "https://cdn.sanity.io/files/ebw9h979/production/9e1ed7d9274cc3af60281b415c600ad3581eb336.mp3",
      ルイ: "https://cdn.sanity.io/files/ebw9h979/production/5fd56a03984c992b18a59f429a272663a8f8d913.mp3",
      レイ: "https://cdn.sanity.io/files/ebw9h979/production/5a293256ec241d5a18dfb5a06c885fd8f54118a9.mp3",
      レキシ: "https://cdn.sanity.io/files/ebw9h979/production/ef394f9d474d072604fac5658688757bd14e97a1.mp3",
      ロウソク: "https://cdn.sanity.io/files/ebw9h979/production/5af253bc8f51b7ff9d5520669f5a9f31a8dbdf56.mp3",
      ロウカ: "https://cdn.sanity.io/files/ebw9h979/production/26bced568c44b342be67481082d66553bed1a110.mp3"
    }
  },
  "can-you-read-these-5-katakana-words-vocabulary-set-9": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/1a293a5db70ec66783e67af47b9722a184bd00ef.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 One hundred and fourteen characters — forty-three katakana now! A night in the forest today: a monkey, and a singing bird! Let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/b379d403f9a99f8fd9f9f8cbb91d1f3582b0e0e9.mp3",
    thanksText:
      "Arigatou! You finished the Set 9 quiz 🎉 Fifteen katakana words — from night to fatty tuna! Matane — see you in the next lesson!",
    wordAudio: {
      ヨル: "https://cdn.sanity.io/files/ebw9h979/production/68c746cb32791586be26aca252d0fe5e04e153d8.mp3",
      ソラ: "https://cdn.sanity.io/files/ebw9h979/production/e5485c029a41c13b00fdd257cd89b0031d9abb49.mp3",
      サル: "https://cdn.sanity.io/files/ebw9h979/production/23152821901ee789b55bba516b948b396b442c90.mp3",
      トリ: "https://cdn.sanity.io/files/ebw9h979/production/a0852af388c13171c2bf14bb516974af91e181b1.mp3",
      モリ: "https://cdn.sanity.io/files/ebw9h979/production/2c54c47ea5110481c760feac59e51613b4c5dd72.mp3",
      ハル: "https://cdn.sanity.io/files/ebw9h979/production/a8e644d8ffab9bf8a5fe55c1a40a07f400fa234b.mp3",
      テラ: "https://cdn.sanity.io/files/ebw9h979/production/6499f8f85e8f46af96bf978e46f19f911816943e.mp3",
      ムラ: "https://cdn.sanity.io/files/ebw9h979/production/900af444083bfab9f5eca1c8092c78458da410f0.mp3",
      ユリ: "https://cdn.sanity.io/files/ebw9h979/production/a6a2d3437403e6ddb99063d6f5dba233e40e52a2.mp3",
      アリ: "https://cdn.sanity.io/files/ebw9h979/production/0fedc0158d4b4c6ad7b283e4609d8dca4ed5af6c.mp3",
      ツル: "https://cdn.sanity.io/files/ebw9h979/production/8eef5bb30f8c7966a4c05ac0f7dccbaf172f28ca.mp3",
      トロ: "https://cdn.sanity.io/files/ebw9h979/production/752e4e71682c8edd5319111eceb59949c9541cc7.mp3",
      コレ: "https://cdn.sanity.io/files/ebw9h979/production/741d0837961137dd7184e49e14cdd7b195410ac5.mp3",
      ソレ: "https://cdn.sanity.io/files/ebw9h979/production/388e2aa10199b73b77af5d8ca9b6fafef253c09f.mp3",
      ライフ: "https://cdn.sanity.io/files/ebw9h979/production/553bc43ba9bf0e82b98331c0ab0f40c57d9dc929.mp3"
    }
  },
  "learn-the-w-row-katakana-lesson-10": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/6d00d48dfcfc046f8093fd64d25cc14984cd55fe.mp3",
    welcomeText:
      "Hi, I'm Bholu! All forty-six katakana letters now — the last three are wa, o and n! Wi and we retired, and the w in wo is silent! Fifteen real words, from a crocodile to a restaurant. Let's read them together. Ready?",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/c41c592b4cbeabd9f616b39962cfd6dd115fc62f.mp3",
    thanksText:
      "You did it — all forty-six katakana! Fifteen real words — wa, o, n! See you tomorrow!",
    wordAudio: {
      ワニ: "https://cdn.sanity.io/files/ebw9h979/production/b1ba888401137f9fbf2a98b52b6009dbf4e55510.mp3",
      ワカメ: "https://cdn.sanity.io/files/ebw9h979/production/0466f34fafa8abe2f6c8abbd27c924ff1b2628cc.mp3",
      レモン: "https://cdn.sanity.io/files/ebw9h979/production/d9103a99fa8fd44b87fae1d5ce16dd76a342bc53.mp3",
      ミカン: "https://cdn.sanity.io/files/ebw9h979/production/5bd14e0fcfc057f83759ca26ad1849214c3da61c.mp3",
      ニホン: "https://cdn.sanity.io/files/ebw9h979/production/8985bf69d98a91b6fedfa4e5e5cea97add7a3979.mp3",
      ワタ: "https://cdn.sanity.io/files/ebw9h979/production/2ff6b1370a129c2ea50f3e0db5e82a5a171ca0aa.mp3",
      カワ: "https://cdn.sanity.io/files/ebw9h979/production/d1db80e8bd018ecf84caba42f356858732d82fa6.mp3",
      ワシ: "https://cdn.sanity.io/files/ebw9h979/production/1c740cae0cc5d3de8c42b0386841d2092f992085.mp3",
      ハワイ: "https://cdn.sanity.io/files/ebw9h979/production/90a2d832bb431e5852eccf2572ba0e4276a8e809.mp3",
      ホン: "https://cdn.sanity.io/files/ebw9h979/production/a4c6988d65483bcf573def3208e34290edc24a0c.mp3",
      サン: "https://cdn.sanity.io/files/ebw9h979/production/fb56f9fbe98b4af2b5af748c2a22b247826885ae.mp3",
      ライオン: "https://cdn.sanity.io/files/ebw9h979/production/63c4140bf9962788e26e8d16c2efc8545008c972.mp3",
      リモコン: "https://cdn.sanity.io/files/ebw9h979/production/ba8bde5f89364cf633aa70a2c79e4f837c49a3a5.mp3",
      メロン: "https://cdn.sanity.io/files/ebw9h979/production/a01da084253603e8291de195fad69884c065adf5.mp3",
      レストラン: "https://cdn.sanity.io/files/ebw9h979/production/eb5c6fb0738124615c070c3546c0beddbc1af6bb.mp3"
    }
  },
  "can-you-read-these-5-katakana-words-vocabulary-set-10": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/5b99f651db00abcffda864fe805cbfc62417833f.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 One hundred and seventeen characters — all forty-six katakana now! A big day out today: a teacher, a bullet train, and a friendly dog! Let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/d402b2373a8164e1466a8558b70cc4cfac717354.mp3",
    thanksText:
      "Arigatou! You finished the Set 10 quiz 🎉 Fifteen katakana words — from teacher to woof-woof! Matane — see you in the next lesson!",
    wordAudio: {
      ワタシ: "https://cdn.sanity.io/files/ebw9h979/production/aac8c3fdacaa253b310c74d4eb817711db763d00.mp3",
      センセイ: "https://cdn.sanity.io/files/ebw9h979/production/d7eca6149903e34ba2ac5e417ce1b53a6e792b60.mp3",
      テンキ: "https://cdn.sanity.io/files/ebw9h979/production/45428428f7cae9ee8e17df3e3c89ff4df79f12dd.mp3",
      シンカンセン: "https://cdn.sanity.io/files/ebw9h979/production/a4d759acde4081fbd01a2a753d6360fc0a530301.mp3",
      ワンワン: "https://cdn.sanity.io/files/ebw9h979/production/7ff1d1a83e579433c4e8004f29acc49a2aa2d08a.mp3",
      カワイイ: "https://cdn.sanity.io/files/ebw9h979/production/fa1aad6badf580e8ee923c1bf390faa658e31e4f.mp3",
      ワクワク: "https://cdn.sanity.io/files/ebw9h979/production/1e8a6744aa43b74fa4dd59b558030f375db2d692.mp3",
      ワラウ: "https://cdn.sanity.io/files/ebw9h979/production/e4472a273594ec9d4597bfd42a92f1603183fbe0.mp3",
      ワカル: "https://cdn.sanity.io/files/ebw9h979/production/63d8062027e582d94fa156f06b424ed2d871c975.mp3",
      コンヤ: "https://cdn.sanity.io/files/ebw9h979/production/aff0c85058ff22c05053698ce24f87d1b7566d03.mp3",
      アンナイ: "https://cdn.sanity.io/files/ebw9h979/production/ac269e6bbc63a5e8d320a82f6a3e0212b947dd3f.mp3",
      トンネル: "https://cdn.sanity.io/files/ebw9h979/production/0d0dbf632f2d95c5debb438454f50514c9b48b75.mp3",
      フランス: "https://cdn.sanity.io/files/ebw9h979/production/c98042b44b36e9a063e44e9119a09403fb6f4a76.mp3",
      サイン: "https://cdn.sanity.io/files/ebw9h979/production/3177c6d68f1593fcd52cc1df5ee4d5a7fd35e394.mp3",
      インク: "https://cdn.sanity.io/files/ebw9h979/production/7ce8acb19a738fef28dab2ee0699f8d80b3343df.mp3"
    }
  },
  "learn-the-g-row-katakana-lesson-11": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/ba7bb895fcc7b10cf7885bb78d8436a82a678580.mp3",
    welcomeText:
      "Hi, I'm Bholu! Two little marks switch the voice on — ga, gi, gu, ge, go! Fifteen real words, from a key to a gorilla. Let's read them together. Ready?",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/f9dc6eb48643380c5dbaaa7b1350ee5fb35168fd.mp3",
    thanksText:
      "You did it — the G-row is yours! Fifteen real words — ga, gi, gu, ge, go! See you tomorrow!",
    wordAudio: {
      ガス: "https://cdn.sanity.io/files/ebw9h979/production/a58ed651bcd917dc2b5c98afac24d19ebe5f7989.mp3",
      カギ: "https://cdn.sanity.io/files/ebw9h979/production/cc7d82982a535f0909ec6513eb5e802ed26c15cb.mp3",
      グミ: "https://cdn.sanity.io/files/ebw9h979/production/6b1976af9d83a3288de4f04caae1e1bf1244d067.mp3",
      ゲタ: "https://cdn.sanity.io/files/ebw9h979/production/472b1c35af43513bcbb96a7ca07175e04397b0b6.mp3",
      ゴリラ: "https://cdn.sanity.io/files/ebw9h979/production/1fb462749a6e1dc82a84da76eb81995f81036e0c.mp3",
      ウサギ: "https://cdn.sanity.io/files/ebw9h979/production/2bb4e55e63230509b016e5e46c33b46f1a8584b6.mp3",
      ネギ: "https://cdn.sanity.io/files/ebw9h979/production/436370225c223b14c10c6388f5670c5139be0f91.mp3",
      ヒゲ: "https://cdn.sanity.io/files/ebw9h979/production/fe3c512271c0f4de7b9b0aa12cc161cade0ebd88.mp3",
      カゴ: "https://cdn.sanity.io/files/ebw9h979/production/2513aa3b7878e6223d917bc63f433df04a0e9a3e.mp3",
      タマゴ: "https://cdn.sanity.io/files/ebw9h979/production/8561d452db8e08f9da3d427b9933033ffd6daf01.mp3",
      リンゴ: "https://cdn.sanity.io/files/ebw9h979/production/c8af8440adea2ec38016fa9ad1eccdbf6b818bc9.mp3",
      イチゴ: "https://cdn.sanity.io/files/ebw9h979/production/e71fa0963d13859bc9c2563b72bfcdda4a475e73.mp3",
      ゴマ: "https://cdn.sanity.io/files/ebw9h979/production/31cdfbd6509c7b1b975750aad3334fb3b8432658.mp3",
      ゴハン: "https://cdn.sanity.io/files/ebw9h979/production/db1b65e004f26702deb292f919d11ecc26789e89.mp3",
      カガミ: "https://cdn.sanity.io/files/ebw9h979/production/e0289a32c898626f0f5cfe48c8dc5d9d241bc848.mp3"
    }
  },
  "can-you-read-these-5-katakana-words-vocabulary-set-11": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/ffd91b023f8a072a97dde04b141183f6fb35ec4a.mp3",
    welcomeText:
      "Namaste! I'm Bholu 🐘 One hundred and twenty-two characters — the G-row is buzzing now! A big tidy-up today: a postcard, silver, and one heavy sofa! Let's practise together!",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/e229cc6736def1d152391a4eabf191a644e42aab.mp3",
    thanksText:
      "Arigatou! You finished the Set 11 quiz 🎉 Fifteen buzzing katakana words — from postcard to rubbish! Matane — see you in the next lesson!",
    wordAudio: {
      ハガキ: "https://cdn.sanity.io/files/ebw9h979/production/ccc8e636f8b81c5af6c1b1f54a594e8324a87b4c.mp3",
      ギン: "https://cdn.sanity.io/files/ebw9h979/production/fada580f4cd1f5bfca6e1655f1f7ac37fd8b799c.mp3",
      カグ: "https://cdn.sanity.io/files/ebw9h979/production/c1823c947d74aa7244ddc20b8660e3ca27007a4f.mp3",
      ゲンキ: "https://cdn.sanity.io/files/ebw9h979/production/d34a33b5d1083f12c64d018566cd25da0ecc640a.mp3",
      ゴミ: "https://cdn.sanity.io/files/ebw9h979/production/ef433a0b0af3601ec74f28a16ba0dca4652e3efb.mp3",
      スゴイ: "https://cdn.sanity.io/files/ebw9h979/production/4506f1ac49074b1703524ce5f80726660949a504.mp3",
      メガネ: "https://cdn.sanity.io/files/ebw9h979/production/9394292a89957df8bdc88430db2b71363577b091.mp3",
      マンガ: "https://cdn.sanity.io/files/ebw9h979/production/d6e39bdf81707b5983d61f669d112586a84d534e.mp3",
      ガラス: "https://cdn.sanity.io/files/ebw9h979/production/a953ba063951fb076adf3768c3b66dcfc254f027.mp3",
      ガクセイ: "https://cdn.sanity.io/files/ebw9h979/production/384d08fd37b14d9f2c3a4e2abeef4d49488ac4f1.mp3",
      ガイコク: "https://cdn.sanity.io/files/ebw9h979/production/7cc827d9bf7b9f1c822682c9e7769c86145dc75e.mp3",
      ヒガシ: "https://cdn.sanity.io/files/ebw9h979/production/00bba9ccb5efb83c067c30ecd8c56d36ef87bbc5.mp3",
      ナガイ: "https://cdn.sanity.io/files/ebw9h979/production/22135ab92dae20d3ede8cfa23760a82c9c6b06c6.mp3",
      ゴゴ: "https://cdn.sanity.io/files/ebw9h979/production/2488cbc027129eff606fd940ea42406d6458e52d.mp3",
      ゲンカン: "https://cdn.sanity.io/files/ebw9h979/production/39fea9fb8e033c48f20611fc1ad6b1d11b63577a.mp3"
    }
  },
  "learn-the-z-row-katakana-lesson-12": {
    name: "Bholu",
    welcomeImage:
      "https://cdn.sanity.io/images/ebw9h979/production/52c1d4e7d639c6a8a1db5ccbce494b971dfe956c-1600x1600.png",
    welcomeAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/411271c85240dac04534d86bf55a33ad1f3921be.mp3",
    welcomeText:
      "Hi, I'm Bholu! Two little marks switch the voice on, again — za, ji, zu, ze, zo! Fifteen real words, from a rainbow to an elephant. Let's read them together. Ready?",
    thanksImage:
      "https://cdn.sanity.io/images/ebw9h979/production/fb1b4fe40b62672b351486a4672002325dc9cb8b-1600x1600.png",
    thanksAudio:
      "https://cdn.sanity.io/files/ebw9h979/production/2d2223b4d632567b3e3c0797b45188c3697c3fa1.mp3",
    thanksText:
      "You did it — the Z-row is yours! Fifteen real words — za, ji, zu, ze, zo! See you tomorrow!",
    wordAudio: {
      ザル: "https://cdn.sanity.io/files/ebw9h979/production/868ee2636bb96153d8e845f596d12f6dac6d20db.mp3",
      ニジ: "https://cdn.sanity.io/files/ebw9h979/production/ea64335bacb14082a2553d7ce15f7fcbb3d1459f.mp3",
      ミズ: "https://cdn.sanity.io/files/ebw9h979/production/a8433a43255a89e9dc14dd3d92bb086d8d41324a.mp3",
      カゼ: "https://cdn.sanity.io/files/ebw9h979/production/830d4cebf0592f626803a185325a37e79d31a137.mp3",
      ゾウ: "https://cdn.sanity.io/files/ebw9h979/production/e2fe490e106e04f31bcf78f9efab15a5fe30103f.mp3",
      フジ: "https://cdn.sanity.io/files/ebw9h979/production/c735f033da22517889ff81c61be21b59f84feca2.mp3",
      アジ: "https://cdn.sanity.io/files/ebw9h979/production/9e00794788bc07ba19a819866b07e05292e1e1f8.mp3",
      モジ: "https://cdn.sanity.io/files/ebw9h979/production/990a13db506ef4e6db9185a7f042bd9523dcefc4.mp3",
      スズ: "https://cdn.sanity.io/files/ebw9h979/production/a889d841ef9657690f2813dd15ddf940e1ab39a2.mp3",
      カズ: "https://cdn.sanity.io/files/ebw9h979/production/14bd6d26f0ad78e00d605fdb1322166723aa0f42.mp3",
      ナゼ: "https://cdn.sanity.io/files/ebw9h979/production/5020cc7d5c2e2e02a6ee2a8fbd9b3053f1b93125.mp3",
      ゼロ: "https://cdn.sanity.io/files/ebw9h979/production/c6dedbc5365d4500a0f530fcb94c5f5964f40eab.mp3",
      カゾク: "https://cdn.sanity.io/files/ebw9h979/production/cfb6b2105b2df420544e46ea2a9453c3e307b694.mp3",
      サザエ: "https://cdn.sanity.io/files/ebw9h979/production/3851e7a76c36f2d69f1e50348f299054da3b7173.mp3",
      ジカン: "https://cdn.sanity.io/files/ebw9h979/production/560fb21135d11766ce2191225e4fb26adcc0ba6d.mp3"
    }
  }
};
