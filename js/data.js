const DATA = {
  room1: [
    { type: "floor",
      image: "images/room1/sparton.png",
      artHeight: "25vh",
      pedestal: "images/pedestals/hourglass.png",
      pedestalWidth: "28vh",                                // how wide pedestal is
      pedestalGap: "-5.5vh",
      plaque: "right",                                      // "below", "right", or "left" (optional, default "below")
      plaqueGap: "3vh",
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
      plaqueGap: "3vh",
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
      plaqueGap: "7vh",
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
      plaqueGap: "2vh",
      short: "Conga Drums", title: "Conga Drums", meta: "1800s-1900s",
      body: "Cultural dances are just one example of the many ways in which people stay rooted in their heritage while building a life in a new country. Cuban rumba, often accompanied by instruments like conga drums, claves, and cajones, reflects the blending of African musical and dance traditions in Cuba. After moving to the United States, many Cuban immigrants and descendants continue to practice these traditions to maintain their connections with their ancestry and rich cultural histories.\n\nFor many immigrants, dancing also creates a sense of community through shared rhythms and movements. In this way, there is no need for spoken word. Dance becomes a universal language that creates a space where immigrants can connect with others who share similar backgrounds. This allows cultural history and knowledge to be passed between generations, which is particularly important for maintaining a cultural presence in a new country."
    },

    { type: "floor",
      image: "images/room2/chicken.png",
      artHeight: "23vh",
      pedestal: "images/pedestals/square.png",
      pedestalWidth: "30vh",
      pedestalGap: "-4vh",
      plaque: "right",
      short: "General Tso's Chicken", title: "General Tso's Chicken", meta: "1970s",
      body: "When we think about Chinese food, we're often thinking about American-Chinese, or Sino-American, food that didn't quite exist in China. Many of the dishes so familiar to us today emerged from the cooking of Chinese immigrants who catered traditional recipes to cater towards local Western palates.\n\nAs the story goes, General Tso's Chicken as we know it today originated in the 1970s after chef Tsung Ting Wang tweaked the recipe to adapt the Taiwanese dish to American tastes in New York City, creating the crispy, sweet, and tangy version popular today.\n\nIn a broader sense, General Tso's Chicken represents how immigrants are constantly finding ways to maintain and share parts of their culture, to remain connected to their roots amidst the constant changes in their lives. While it is certainly empowering, it also requires us to reconsider how we treat popularized, Americanized versions of traditional dishes and practices. It is important to recognize that authenticity may have been sacrificed in the process of adapting these dishes for local tastes, thus reshaping their identities to fit Americanized preconceptions of those identities."
    }
  ],

  room3: [
    { type: "wall",
      image: "images/room3/tarbeach.png",
      frame: "images/frames/frame5.png",
      frameInset: "-29%",
      plaque: "right",
      plaqueGap: "11vh",
      short: "Tar Beach", title: "Tar Beach", meta: "1988 · Faith Ringgold",
      body: "\"Tar Beach\" is the first quilt in Faith Ringgold's series entitled Women on a Bridge. It is a colorful, light-hearted composition that depicts eight-year-old Cassie Louise Lightfoot flying over New York City from the rooftop of her Harlem apartment, where her family is gathered on a summer night.\n\nThis quilt is as beautiful as it is meaningful. It combines artwork with traditions of textile-making, linking back to the traditional applique form of quilt-making that Black Africans brought and combined with European quilting styles. Quilts were a major part of African American life, whether it was for communicating codes with fugitives or passing stories visually through generations. In this piece, even the medium itself is intimately tied with identity.\n\nMany have also interpreted the action of Cassie's flight as her way of symbolically claiming ownership of the city and landmarks as her own. This opens up discussions for how identity might be deeply connected to hopes of freedom and imagination in America, allowing each individual their own chance to envision a future and position for themselves within the country."
    },

    { type: "floor",
      image: "images/room3/dream.png",
      artHeight: "30vh",
      pedestal: "images/pedestals/triangle.png",
      pedestalWidth: "30vh",
      pedestalGap: "-6vh",
      plaque: "right",
      plaqueGap: "2vh",
      short: "I Was Their American Dream", title: "I Was Their American Dream", meta: "2019 · Malaka Gharib",
      body: "Malaka Gharib grew up in the United States as a child of mixed identities, coming from a Filipino, Catholic mother and an Egyptian, Muslim father. Her autobiographical graphic novel illustrates her journey as she navigates dual cultural and religious backgrounds in the United States, tackling what can almost be considered a triple identity of sorts. Throughout her story, Gharib learns to embrace different parts of her background and combine them into a identity uniquely her own, rather than choosing or disregarding cultures for the sake of \"fitting in.\"\n\nGharib's experience is not a unique one. It reflects the lives of many mixed-ethnicity individuals in America who often feel pressured to identify with one version of themselves, explain their identities to others, or prove themselves to be \"American\" enough. It all speaks to how there is no one way to look, behave, or identify as American, and how being able to appreciate multiple ethnic backgrounds is itself a part of the American experience."
    },

    { type: "wall",
      image: "images/room3/hapa.png",
      frame: "images/frames/frame6.png",
      frameInset: "-20%",
      plaque: "right",
      plaqueGap: "8vh",
      short: "Part Asian, 100% Hapa", title: "Part Asian, 100% Hapa", meta: "2006 · Kip Fulbeck",
      body: "In this photography book and traveling art exhibition project, Kip Fulbeck explores multiracial identity among people of partial Asian or Pacific Islander heritage. \"Hapa\" literally means \"half\" in Hawaiian, and it is commonly used to describe people of multiracial or mixed ancestry. Fulbeck is himself from a mixed race ethnic background, consisting of English, Welsh, Irish, and Cantonese origins. He explained how he often struggled with his mixed identity for much of his childhood, which inspired him to initiate this project.\n\nThe art exhibition is a series of portraits of people who identify as multiracial. Each subject is represented through a photo, along with their handwritten response to the question \"What are you?\", a question that is commonly directed towards people of mixed backgrounds because of society's desire to conveniently categorize them. Interestingly, Fulbeck followed up 25 years after the original project with the same participants to see how their thoughts might have changed.\n\nFulbeck's project gives multiracial-identifying individuals a rare chance to represent themselves on their own terms rather than through the lens of other people's assumptions. It is a testament to how personal one's identity is, but it also raises awareness about the unfortunate reality in which people are expected to explain and justify their identities to others in the first place."
    },

    { type: "floor",
      image: "images/room3/maria.png",
      artHeight: "37vh",
      pedestal: "images/pedestals/vase.png",
      pedestalWidth: "40vh",
      pedestalGap: "-6vh",
      plaque: "right",
      plaqueGap: "4vh",
      short: "Maria Tallchief", title: "Maria Tallchief", meta: "1925-2013",
      body: "Maria Tallchief was America's first major prima ballerina. More importantly, she was the first Native American Osage to hold the title. Although she was widely recognized from the beginning, many managers and advisors tried to persuade her to change her last name so dance companies wouldn't discriminate against her in the future, but she refused and continued to dance under her Osage surname. After Tallchief retired, she opened the Chicago City Ballet and continued to advocate for Native American recognition in her profession.\n\nTallchief is just one example of the many colored professionals who achieved success in predominantly European-influence industries while preserving connections to their cultural backgrounds. It presents a meaningful opportunity to examine how people can integrate ethnic identities into mainstream American cultural institutions to create more personal, diverse forms of expression. That being said, many barriers continue to exist for women and people of color, but Tallchief serves as a powerful example of someone who challenged stereotypes and achieved success in a field where her identity was historically underrepresented."
    }
  ]
};