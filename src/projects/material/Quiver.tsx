import {
  MyProjectTitle,
  MyHeader1,
  MyLargeImage,
  MyOuter,
  MyText, MyMaterialList, MyLink, MyBold, MyMultiImage, MyImage
} from "../../components/SingleProjectComponents.tsx";

export const Quiver = () => {


  return (
    <MyOuter>
      <MyProjectTitle date={new Date('2026-10')}>Quiver</MyProjectTitle>
      <MyText>
        I started archery and the day I bought my first arrows, I biked arrow-first into the door of the parking garage
        and bend them a bit. So I figured I needed a better way to transport my arrows. It ended up serving dual purpose
        as both for transporting and as a quiver.
      </MyText>
      <MyHeader1>My restrictions</MyHeader1>
      <MyText>
        The best material would probably be PVC tube like this <MyLink
        href={"https://www.silvan.dk/produkt/plastmo-plast-nedloebsroer-oe75-mm-3-m-graa-9200-8621575"}>downpipe</MyLink> but
        it would make it more expensive and less fun so I went with cardboard.
        The size was because I have some water bottles with had a decent size and most importantly are the same width
        over a long area.
      </MyText>
      <MyMaterialList materialListItems={[
        {
          text: 'Cardboard',
          note: ''
        },
        {
          text: 'Super Glue',
          note: ''
        },
        {
          text: 'Bag strap',
          link: 'https://panduro.com/da-dk/products/sy-strik/tekstildekoration/tasketilbehor/taskerem-beige-med-monster-langde-250-cm-bredde-38-cm-450246'
        },
        {
          text: 'Adjustable bag buckle',
          link: 'https://panduro.com/da-dk/products/sy-strik/tekstildekoration/tasketilbehor/taskespande-justerbart-2-pak-47%C3%9723-mm-solvfarvet-maks-rembredde-38-mm-983472'
        },
        {
          text: 'Bag strap carabiner',
          link: 'https://panduro.com/da-dk/products/sy-strik/tekstildekoration/tasketilbehor/karabinhager-karabinlas-til-skulderrem-2-pak-solvfarvet-60%C3%9745-mm-40-mm-abning-983474'
        },
        {
          text: 'Sewing thread in a fitting color',
        },
        {
          text: 'D-ring',
          link: 'https://panduro.com/da-dk/products/sy-strik/tekstildekoration/tasketilbehor/d-ring-2-pak-42%C3%9730-mm-solvfarvet-maks-rembredde-45-mm-983459'
        },
      ]}/>
      <MyHeader1>How it was made</MyHeader1>

      {/*The slits*/}
      <MyText>
        My cardboard had two layers of waves, a thin and a more coarse one and I think that was lucky for the stability.
        The cardboard is somewhat bendable already but to make it more bendable, I decided to cut slits all the way down
        on every single vally on the coarse side. These cuts allowed the cardboard to bend very well against the
        direction of the cuts. It could bend both coarse side in and coarse side out, but I decided coarse side out
        because I figured these lines could be used to make the seam lines less visible in comparison.
      </MyText>

      <MyMultiImage images={[{src: "quiver/cardboard.jpg", alt: ""}, {src: "quiver/slitted.jpg", alt: ""}]}/>

      {/*Making the tubes*/}
      <MyText>
        I taped two water bottles together to have a long tube of a single width, and put lots of packing tape on it to
        protect it from the glue. Then I wrapped the cardboard around the water bottles and held it in place with
        painters tape while I glued it with Super Glue. When the glue dried, I took it off the bottles and had a nice
        fairly circular cardboard tube. The box I had the cardboard from didn't have sides long enough to do everything
        in one, so I ended up having 3 tubes of 2 lengths. I took 2 of these and glued them together to be one long tube
        with a very visible seam inbetween.
      </MyText>
      <MyMultiImage images={[{src: "quiver/tube.jpg", alt: ""}, {src: "quiver/tube_making.jpg", alt: ""}]}/>

      {/*The ends*/}
      <MyText>
        I wanted the ends to be robust so the arrow tips doesn't destroy the quiver while also does not damaging
        themselves. So instead of a flat piece of cardboard, I made the ends by cutting cardboard much in the same way
        but in thinner strips, and gluing it into a spiral in the same size as the inside of the cardboard tubes. This
        way I used the holey sides of the cardboard, which handles pointy ends better than the flat side does.
        This also adds a lot of stability to the tube.
        I added a flat piece on the end for looks, protection and easy painting.
        I used super glue here and I put the non-glued side towards the arrows, since I figured that the glued side
        might or might not hurt the tips, but the non-glued side would certainly not.
      </MyText>


      <MyMultiImage
        images={[{src: "quiver/bottom_strips.jpg", alt: ""}, {
          src: "quiver/bottom_rolled.jpg",
          alt: ""
        }, {src: "quiver/bottom_lidded.jpg", alt: ""}]}
      />


      {/*Connecting the two parts*/}
      <MyText>
        Here, I had two ideas, either a simple <MyLink href={"https://en.wikipedia.org/wiki/Interference_fit"}>friction
        fit</MyLink> or a simple kind of thread with a knob on one side and a v-shaped groove on the other. I decided to
        try the simpler friction fit first, just hoping the simple solution works.
        I was lucky that I did coarse side out, because I think friction fits works a lot better with smoother sides.
        For the connector I used same technique but inside out, so it is smooth sides towards each other.
        So for this technique is doing quite well, and I am aware that it might be less effective with some usage, but
        I'll figure that out if it happens.
      </MyText>

      {/*Holes in the connector*/}
      <MyText>
        For transport, it is smart if the arrows don't move around too much, so I added a piece of cardboard with holes
        for arrows to the end of the connector to act as a stabilizer. My arrows are 6mm and I made the wholes with an
        8mm wood drill. Drilling in cardboard is far from perfect so the actual wholes fit the arrows quite well, and it
        holds them quite well without being too tight.
        The whole piece can be pulled out so it is not in the way while using it as a quiver and it stabilizes the round
        shape.
      </MyText>
      <MyImage src={"quiver/connector_v1.jpg"} alt={""}/>

      {/*Straps and visual design*/}
      <MyText>
        I bought a few paints which I liked and settled on a dark green base, because it is nice but also fairly
        discreet. I actually ended up painting about 6 layers because I didn't know which color to use, but I think in
        the end it was a good thing because all that acrylics probably helps in protecting the cardboard from the
        elements.
        I wanted to paint something on the side, but I didn't know what to paint, so I decided to do it later.
      </MyText>

      {/*Shopping*/}
      <MyText>
        I already had 2 D-rings and a light blue 40mm strop, but when I saw the dark green/cream striped one, I knew it
        would be better, and I got that instead. I also got the rest of the hardware on the list.
      </MyText>

      {/*Carrying*/}
      <MyText>
        Since I want it to have two functions, a quiver and an arrow tube, I needed two ways to carry it. I found some
        images online and analyzed some of the other archers' equipment.
        Arrow tubes are usually carried over the shoulder.
        Quivers can be worn in multiple ways, but I really like quivers carried by the side of the hip, since like a
        very manageable location for accessing while not being in the way. So to support both I decided on two straps
        with carabiners which can hook into the belt hoops of my jeans, and a middle piece to make the straps long
        enough to fit around my upper body. I also made the middle strap adjustable, partly because it makes it easier
        to find the correct length.
      </MyText>

      {/*Adding the straps*/}
      <MyText>
        I decided to use strap to cover up the connection between the carrying straps and the cardboard, so the only
        visible connections are between the carrying strap and itself.
        A side quiver is held at an angle, so I made the back/bottom strap long and the front/top strap short.
        Strap to cardboard was connected with hot glue and strap to strap was with hot glue and sewing by hand. I did it
        by hand because I don't have a sewing machine, but it also ended up being kinda nice because doing it by hand
        adds a lot of control and I was able to mainly sew with my dark green thread in the dark green areas on the
        strap, and hide the thread otherwise. It made the sewing a lot less visible than with a more classic sewing
        machine version with an X inside a box. Probably also less durable, but that's why I added the glue.
      </MyText>

      <MyLargeImage src={"quiver/design.jpg"} alt={""}/>
      <MyImage src={"quiver/lid_usage.jpg"} alt={""}/>

      {/*Status + testing*/}
      <MyText>
        So, after sewing the straps together, and making the connecting piece, I had a functioning quiver + arrow tube
        so I brought it with me to archery to test it out. I tested it with different strap lengths and connected to
        different belt hoops as well as with or without the connecting piece to hold the arrows in place. From that I
        decided to shorten the front strap and realised that having the arrows being held apart was nice, but the
        connection was way too tight for active use.
      </MyText>

      {/*Changes*/}
      <MyText>
        So, I shortened the front strap and made a new system. Since I like the separation, I wanted to add a permanent
        seperator, which splits the tube into 6 large evenly sized parts as well as a temporary one for transport which
        held the arrows in place
      </MyText>

      {/*The 6-split*/}
      <MyText>
        I cut 3 pieces of cardboard with slits in them such that they all could be connected in the middle. I eyed the
        slit in the middle and instead made a template to hold the pieces in place. This had the correct width of the
        cardboard and was made with a protractor to make nice even 60° angles. I then just slided it over the connected
        cardboard gluing close to the template where it was well held in place.
        I glued this with hot glue because the slits were maybe not the straightest cuts.
      </MyText>
      <MyText>
        On the top of it, I added another piece of cardboard with the right cuts, just for looks. I made the cuts by
        tracing a pen around the side of it, so the trace was always half a pencil width away from the edge and then
        just added a nice arc in the middle.
      </MyText>
      <MyText>
        I then put it in the tube as is. I didn't need to glue it because it is such a tight fit and I would probably
        destroy it if I tried to take it out.
        With this splitter in it, the bottom tube holds the round shape very well and is very resistant.
      </MyText>

      <MyMultiImage images={[
        {src: "quiver/splitter.jpg", alt: ""},
        {src: "quiver/splitter_with_template.jpg", alt: ""},
        {src: "quiver/splitter_head.jpg", alt: ""}
      ]}/>

      {/*New connector*/}
      <MyText>
        Then I put the old connector back in, but realised that the holes don't line up, so I made a new one. For this
        one I also spend some more time trying to put the holes in places where the arrows would be as far apart as
        possible.
      </MyText>
      <MyText>
        Here, I realised that lining up the two sets of holes are easier said than done, so I had to add a guide. It is
        just a slice of cardboard on the inside of the tube and a gap in the side of the connector which the slice
        fits into. I also added some round-ish edges to make insertion easier. This is currently working, but it doesn't
        seem very stable and I think I will have to find a better solution or at least something with better sideways
        stability.
      </MyText>

      <MyMultiImage images={[
        {src: "quiver/connector_sliver.jpg", alt: ""},
        {src: "quiver/connector_v2.jpg", alt: ""},
      ]}/>


      {/*Placing them correctly*/}

      <MyHeader1>My experience</MyHeader1>
      <MyText>
        <MyBold>Taping the tubes: </MyBold>
        The packing tape left a lot of residue on the water bottles, which I could remove with a lot of MultiSolve, but
        it wasn't nice. If I did it again, I would try to first wrap the bottles in painters tape as it doesn't leave
        residue and then packing tape to protect it from glue and paint.
      </MyText>

    </MyOuter>
  )
}
