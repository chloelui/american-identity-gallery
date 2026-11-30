const DATA = {
  room1: [
    { type: "floor",
      image: "images/room1/sparton.png",
      artHeight: "25vh",
      pedestal: "images/pedestals/hourglass.png",
      pedestalWidth: "28vh",                                // how wide pedestal is
      pedestalGap: "-5.5vh",
      plaque: "right",                                      // "below", "right", or "left" (optional, default "below")
      short: "Sparton \"Kingsway\" TV", title: "Sparton \"Kingsway\" TV", meta: "1960 · Canadian Post Card Company",
      body: "Purchases of commodities like refrigetors, cars, televisions, and homes shot up with postwar consumer prosperity. To many, these objects represented the ideal American life. Especially after the grueling war, this new prosperity gave hope to many, giving the illusion that they could leave the dark events in the past.\n\nAlong with physical items, the American atomic family was idolized and portrayed in the media as the model family for people to follow. Notably, they were often represented as white families with traditional, patriarchal family structures. This made it seem as if anyone and everyone could eventually achieve this standard of life, but this was not the case for many Americans." },

    { type: "wall",
      image: "images/room1/standardofliving.png",
      frame: "images/frames/frame1.png",
      frameInset: "-20%",                                    // how far frame extends past art
      plaque: "below",
      plaqueGap: "7vh",
      short: "World’s Highest Standard of Living", title: "World’s Highest Standard of Living", meta: "1937 · Margaret Bourke-White",
      body: "This photo was taken by photographer Margaret Bourke-White in Louisville after the flooding of the Ohio River, which killed almost 400 people and left millions homeless. It became recognizable to many Americans during the Great Depression for its juxtapositions of an idealized America in the backdrop against the harsh reality, especially for people of color.\n\nThe black and white coloring emphasizes the dreary reality of poverty, contrasted against the bright, looming depiction of prosperity in the background, almost taunting the viewer. Looking at this image, one begins to wonder who the American Dream was actually made for." },

    { type: "floor",
      image: "images/room1/ernest.png",
      pedestal: "images/pedestals/square.png",
      pedestalWidth: "24vh", 
      pedestalGap: "-2vh",
      plaque: "right",
      short: "Ernest Green", title: "Ernest Green", meta: "1958", 
      body: "Ernest Green was the first black student to graduate from Little Rock Central High School in 1958. He was a member of the Little Rock Nine, a group of the first nine African-Americans to attend an all-white public school. They were only able to form thanks to the decision in Brown v. Board, which called for an end to racial segregation in public schools. However, covert forms of segregation in education remained and was particularly strong at the time. During Green's graduation, 125 guardsmen were sent for protection.\n\nEducation and the pursuit of success and independence is a hallmark of the American dream. Education is commonly seen as a pathway to success, but different groups have unequal access to these opportunities, skewing the definition of the American dream. Although the dream is presented as a universally achievable goal, the opportunities to achieve that goal is often only available to a limited group of people." },

    { type: "wall",
      image: "images/room1/woman.png",
      frame: "images/frames/frame2.png",
      frameInset: "-18%",
      plaque: "below",
      plaqueGap: "7vh",
      short: "Woman at Work in Philadelphia Navy Yard", title: "Woman at Work in Philadelphia Navy Yard", meta: "1918",
      body: "The outbreak of World War I led many women to join the machining workforce. For once, women became a crucial part of the workforce and war effort.\n\nTheir contributions to the war demonstrates how the labor of those making possible the American dream is often concealed under the more visible images of idealized America. The reality is that the economic growth powering the American image relies on physical labor that isn't sufficiently addressed.\n\nFurthermore, women's experiences of the American dream differed greatly from those of men, and much like people of color, they were often excluded from the country's major advancements."
    }
  ],

  room2: [
    { type: "wall",
      image: "images/room2/certificate.png",
      frame: "images/frames/frame3.png",
      frameInset: "-15%",
      plaque: "right",
      short: "Document of Certificate Verification", title: "Document of Certificate Verification", meta: "1960 · U.S. National Archives and Records Administration",
      body: "The Chinese Exclusion Act, passed in 1882, banned Chinese laborers from immigrating to the United States for 10 years. It was the first time that an ethnic group had been federally prohibited from entering the Land of the Free. Not only did it require non-laborers to get certification to prove their citizenship qualification, but it also placed new requirements on Chinese residents who already lived in America if they wanted to re-enter after leaving.\n\nIn 1902, Congress extended the Chinese Exclusion Act for another 10 years through the Geary Act, which added restrictions by requiring Chinese residents to register and obtain certificates of residence, like the one depicted. Any residents who failed to provide certificates of residence could face deportation. These exclusion acts were only repealed in 1943, when China became a member of the Allied Nations in World War II, but the quotas still remained on Chinese immigrants.\n\nFrom the very beginning, federal laws limited who got to enjoy the American experience. Specific ethnic groups, like the Chinese, were targeted due to biased perceptions. Even after becoming legally accepted as American, many immigrants still face overt, but more often covert, forms of alienation. For Chinese-Americans specifically, the imposed concept of the \"model minority\" further complicates relationships with other races, making it ever the more difficult to integrate. This all comes to show how the process of immigration and assimilation does not end at the border."
    },

    { type: "wall",
      image: "images/room2/maus.png",
      frame: "images/frames/frame4.png",
      frameInset: "-23%",
      plaque: "below",
      plaqueGap: "9vh",
      short: "Maus I", title: "Maus I", meta: "1986 · Art Spiegelman",
      body: "Art Spiegelman's landmark graphic novel revisits a World War II survivor's experiences in his homeland. The novel is importantly situated in the United States as a retelling of a story to later generations. Vladek, who is both Art's father and a central character of the semi-biographical novel, is an Polish immigrant, but his war trauma and survival habits evidently bleed into his everyday life in America, having consequential impacts on his daily life and interpersonal relationships.\n\nEven after crossing physical borders and being geographically and temporally separated from difficulties in their homelands, immigrants carry burdens with them to their new homes, forcing them to learn how to grapple with their new lives. Especially for individuals whose native language is not English, adaptation is a significant challenge, as language is a major part in determining who gets to be considered truly American.\n\nFrom various biological and psychological studies, it has also been shown that these difficulties can also spread intergenerationally, affecting children of immigrants. The immigrant experience is then not confined to immigrants themselves, but rather a constant fight that is carried across generations."
    },

    { type: "floor",
      image: "images/room2/drums.png",
      artHeight: "55vh",
      plaque: "right",
      short: "Conga Drums", title: "Conga Drums", meta: "1800s-1900s",
      body: "Cultural dances are just one example of the many ways in which people stay rooted in their heritage while building a life in a new country. Cuban rumba, often accompanied by instruments like congo drums, claves, and cajones, reflects the blending of African musical and dance traditions in Cuba. After moving to the United States, many Cuban immigrants and descendants continue to practice these traditions to maintain their connections with their ancestry and rich cultural histories.\n\nFor many immigrants, dancing also creates a sense of community through shared rhythms and movements. In this way, there is no need for spoken word. Dance becomes a universal language that creates a space where immigrants can connect with others who share similar backgrounds. This allows cultural history and knowledge to be passed between generations, which is particularly important for maintaining a cultural presence in a new country."
    },

    { type: "floor",
      image: "images/room2/chicken.png",
      artHeight: "23vh",
      pedestal: "images/pedestals/square.png",
      pedestalWidth: "30vh",
      pedestalGap: "-1.5vh",
      plaque: "right",
      short: "General Tso's Chicken", title: "General Tso's Chicken", meta: "1970s",
      body: "When we think about Chinese food, we're often thinking about American-Chinese, or Sino-American, food that didn't quite exist in China. Many of the dishes so familiar to us today emerged from the cooking of Chinese immigrants who catered traditional recipes to cater towards local Western palates.\n\nAs the story goes, General Tso's Chicken as we know it today originated in the 1970s after chef Tsung Ting Wang tweaked the recipe to adapt the Taiwanese dish to American tastes in New York City, creating the crispy, sweet, and tangy version popular today.\n\nIn a broader sense, General Tso's Chicken represents how immigrants are constantly finding ways to maintain and share parts of their culture, to remain connected to their roots amidst the constant changes in their lives. While it is certainly empowering, it also requires us to reconsider how we treat popularized, Americanized versions of traditional dishes and practices. It is important to recognize that authenticity may have been sacrificed in the process of adapting these dishes for local tastes, thus reshaping their identities to fit Americanized preconceptions of those identities."
    }
  ]
};