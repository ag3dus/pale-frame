// ===== LORE: who lives on the Landing, what they say, and what turns up out there. Words only, no rules =====
// Nobody in here says outright what the machines are. If a line explains it, the line is wrong.
// t = tale(), what has happened so far: beat = bosses scrapped, slain = machines by kind, open = Halden has done it once
const FOLK={
 mags:{name:'Mags',post:'Depot',story:[
   ['m1',t=>1,['You came in on the right side of the counter. The ones who come in on the other side never buy anything.','No tag on you. Everybody has a tag. Well, your scrap spends the same.','Mags. This is the Landing. Seven of us, a mule, and nobody giving orders. Look round. Don\'t lean on Tove\'s wall.']],
   ['m2',t=>t.beat.foreman,['The Foreman, was it. He used to sign for my deliveries. Always spelled my name right.','I\'m not blaming you. I\'m only saying he had nice handwriting.']],
   ['m3',t=>t.beat.governor,['The lamps went down for a second and came back up without him. So they never needed him.','Half my prices were his idea. I\'m keeping them.']],
   ['m4',t=>t.beat.deepwell,['It\'s quiet under the floor. I had got so used to it I thought it was me.','Buy something. I don\'t like how much I can hear.']],
   ['m5',t=>gone(t),['Brandt owes me for a belt. Owed. I don\'t know which.','What would he want with it now. It would go round him six times.']],
   ['m6',t=>turnt(t),['Somebody coughed last night. Nobody here has anything to cough with.','I have moved the cups to the top shelf. Don\'t ask me what I think is going to reach for them.']]],
  idle:['That cup is mine. No, there is nothing in it. I like having it there.','I count the shelves every morning. I couldn\'t tell you when I last slept, but I can tell you it\'s morning.','I had a shop before. Same shop, I think. Smaller door.','If a thing has a name written inside it, I don\'t sell it. I give it to Tove.']},
 ansel:{name:'Ansel',post:'Body shop',story:[
   ['a1',t=>1,['Stand in front of the mirror. No, don\'t fix anything yet. Look first.','Ansel. I hammer out the dents. Some of them are on the inside.']],
   ['a2',t=>t.beat.foreman,['They brought me the Foreman\'s faceplate to straighten, once. He asked me to leave the dent.','He said it was from a door frame, at home.']],
   ['a3',t=>t.beat.governor,['The Governor had eleven coats of white on him. Under the last one there was a handprint.','I left it where it was.']],
   ['a6',t=>t.beat.chair,['Somebody brought me a piece of a chair. Good chair. Somebody had polished the rests with their sleeves.','I sanded it back. There was another chair under it.']],
   ['a4',t=>t.beat.deepwell,['Nobody ever painted the deep one. No point, they said. Who would see it.','There was a face drawn on the inside of the plate. Two eyes and a mouth, the way a child does it.']],
   ['a5',t=>gone(t),['Brandt came by to use the mirror, after. He had to stand on a crate.','He laughed so much that he had to sit down again.']],
   ['a8',t=>t.beat.osei,['You had a dent there, on the shoulder. I was going to do it today.','I didn\'t do it. Did you do it?']],
   ['a9',t=>t.beat.gardener,['I tried to match your color. It was darker when I came back with the brush.','I will leave the can open. You tell me when it stops.']],
   ['a7',t=>turnt(t),['You brought something in on your boots, from the city. I scraped it off the floor.','In the morning it had closed over the scratch.','Brandt asked for the mirror. I told him it was broken.']]],
  idle:['Everybody asks for the same thing first. Taller.','Most people look in the mirror once and then look at their hands.','Paint covers everything except the walk.','You want the Governor\'s shoulders, you can have the Governor\'s shoulders. I\'m not a snob.','I had red hands when I came here. It took me a week to find out it was only paint.']},
 tove:{name:'Tove',post:'The wall',story:[
   ['t1',t=>1,['Mind the string.','Every one of these came off somebody. I hang them by row, the way they stood. Not by number. They have had enough of numbers.']],
   ['t2',t=>t.beat.foreman,['He had two tags, the Foreman. One said FOREMAN 09. The other was sewn inside the collar.','I can\'t read the sewn one. It\'s in a child\'s writing.']],
   ['t3',t=>t.beat.deepwell,['The deep one never had a tag. I asked Halden to look twice.','He found scratches by the seat, one for every day. Then he put it down and went for a walk.']],
   ['t4',t=>(t.q.tags?.step||0)>2,['I looked at the blank one again, with a lamp behind it. It was never blank. Somebody polished the name off.','It has your stamp.']],
   ['t7',t=>t.beat.osei,['There was a tray of tags in that place, wasn\'t there. Cut, but not stamped. He had cut them before anybody came in.','I counted what is missing here. It is the same number.']],
   ['t8',t=>t.beat.gardener,['You smell of cut grass. I haven\'t thought about that since I had a door of my own.','He had labels, Corrin says. On sticks. Did you read them? No. I wouldn\'t have either.']],
   ['t5',t=>turnt(t),['BRANDT. LOWER ROWS. PUTS HIS TOOLS AWAY. I read it to him, and then I read it again. All night, the one line.','Around four he said it before I did.']],
   ['t6',t=>turnt(t)&&t.nights>1,['Two of the small ones I got to late. I had their tags in my hand.','So that is what they are for. And I have been hanging them on a wall.']]],
  idle:['Some have a second name scratched on the back. Small, the way you would mark a coat.','There is a blank one on the end. I hang it there so nobody has to stand next to it.','I say good night to them. It takes a while now.','Nineteen of them have the same date. I thought it was a birthday. It is only the day they were stamped.']},
 halden:{name:'Halden',post:'Workshop',story:[
   ['h1',t=>1,['Stop there. Let me see how you stand.','Your weight is wrong. You walk as if you had somewhere to be. Nobody has walked like that in here for years.','Halden. I open things. Doors first, then drums. Now I have something with nine bolts, one latch, and one part that is neither.']],
   ['h2',t=>t.beat.foreman,['You got the frame out of the Foreman. Put it down here.','Straps. Why would a machine need straps.']],
   ['h3',t=>t.beat.governor,['The Governor\'s frame is lined. Wool, two layers. Somebody was worried about the cold.']],
   ['h6',t=>t.beat.chair,['I looked at what you left of the big one. I looked for the frame. There isn\'t one.','It didn\'t need one any more. Go and wash. Please.']],
   ['h4',t=>t.beat.deepwell,['The deep one\'s is worn through on the left. It sat leaning for thirty years. The lamp was on that side.','That makes three. I know where the last bolt goes.','Brandt says he will go first. I told him to think about it. He said he has had the time.']],
   ['h5',t=>t.open,['It took most of a night. Nine bolts, one latch. The last part opened by itself.','He asked if it was morning. I said yes. I went and looked afterwards. It was.','So it can be done. Now there are only the rest of them.']],
   ['h7',t=>turnt(t),['He came back by himself. He asked me not to look while he put it on.','The bolts were fine. The seal was fine. I have checked it four times. It was never the seal.','All I ever did for them was open a window.']]],
  idle:['The bolts are left-handed. Whoever built these did not want them opened by accident. That is not the same as not wanting them opened.','I have good hands. I don\'t know where I learned it.','Nobody locks a thing from the inside unless there is an inside.']},
 brandt:{name:'Brandt',post:'The pen',story:[
   ['b1',t=>1,['Weapons stay down past the line. In the pen you can hit what you like. The posts don\'t mind. I asked.','Brandt. I was a headsman on the lower rows. One swing, then the next one. One day I stopped with it over my head.','My arms were tired. They don\'t get tired.']],
   ['b2',t=>t.beat.foreman,['You went in under his left. I can tell by your paint. He always left it open. I told him about it for years.']],
   ['b3',t=>t.beat.deepwell,['Halden has his bolts in a row. I told him I am not busy.','If it goes wrong, look after the pen. If it goes right, look after the pen.']],
   ['b4',t=>turnt(t),['Not so close. No. Come here, let me see if I mind.','It started in the arms. They got tired. I was so pleased.','Brandt. That\'s me. Tove says it and I say it back.','The pen is open. I would like to hit something that doesn\'t mind.']]],
  idle:['Listen for the breath before they swing. Don\'t ask me what is breathing.','I keep the line clean. A line ought to be clean.','I still count the rows in my head. I get to four hundred and then somebody says my name.'],
  late:['Brandt. Lower rows. Go on, I am only checking.','I can smell the beans from here. I would rather not tell Esk how they smell.','I count to four hundred, and then I say it myself.','The belt doesn\'t fit any more. I have hung it where I can see it.']},
 pim:{name:'Pim',post:'Lights',story:[
   ['p1',t=>1,['Are you new or are you old? Halden says I was nine. He won\'t say nine what.','I do the lights! I have wire and I have sockets. I don\'t have fuses. They took all the fuses so nobody would look up.']],
   ['p2',t=>t.beat.governor,['Is it true he could fly? Did he look like he liked it?']],
   ['p3',t=>gone(t),['There is a light on in the end one now. I waved. It waved.']],
   ['p4',t=>turnt(t),['The end one went out. I changed the fuse. It wasn\'t the fuse.','I waved anyway. It waved back for a really long time.']]],
  idle:['I am not scared of the dark. I am scared of the bit before.','Esk showed me a leaf. It is the only thing here that gets bigger.','Do you dream? I do this one where I have shoes.','Don\'t step on the neighbours! By the pipe. They are quick, but you are really heavy.','I used to fit under the benches. Somebody must have changed the benches.']},
 esk:{name:'Esk',post:'Garden',story:[
   ['e1',t=>1,['Eleven years I cut rows. Then I looked down and there weren\'t any. Only floor. Very clean floor.','Esk. I have a box of dirt and a lamp now. I have had worse jobs. I have had this job, in fact, only without the dirt.']],
   ['e2',t=>t.slain.mower,['You met one like me up there. Red blade, long legs.','No. Don\'t tell me how it went.']],
   ['e3',t=>t.beat.deepwell,['The ground stopped shaking and three of them came up the same morning. As if they had been waiting for it to be quiet.']],
   ['e4',t=>turnt(t),['They doubled overnight. All of them, and all of them leaning at the pipe wall.','I was so happy that I forgot to wonder.']]],
  idle:['I don\'t know what we will do when they are ripe. Look at them, I suppose. I have a feeling there was more to it.','Pim talks to the beans. I have asked him to keep it positive.','You can have a go with the watering can. No? People used to queue for it.']},
 corrin:{name:'Corrin',post:'Haulage',story:[
   ['c1',t=>1,['Don\'t mind me. I am only heavy. I brought the whole north platform down here on my back, two benches at a time.','Corrin. There were two of us on the route, me and the hound. He went after a noise and I told him leave it. He never once left it.']],
   ['c3',t=>t.beat.master,['I took two loads down to the harbor once. Coats, mostly. And I brought two loads back.','The coats stayed there.']],
   ['c2',t=>turnt(t),['My feet have stopped hurting. I looked. I am not going to look again.','Put your ear here. It isn\'t ticking. It is doing the other thing.']]],
  idle:['The benches are for waiting. People came and waited on them. I never saw what for, but they always had their coats on.','My feet hurt. I have looked, and there is nothing down there that could.','Put your hand there. No, lower. Is it ticking? It ought to be ticking.']},
 oda:{name:'Oda',post:'On the set',story:[
   ['o1',t=>1,['The chair is empty. The set is warm.','So you found the booth. Don\'t sit in the chair. It sticks.','I know what you want to ask. Ask me when you have been further down.']],
   ['o2',t=>t.beat.foreman,['That was the easy one. He liked shouting. The ones who never shouted signed more.']],
   ['o3',t=>t.beat.governor,['You turned the lights off for a whole second. I have waited a long time to hear that.']],
   ['o4',t=>t.beat.deepwell,['There. Now nothing up here is holding anything shut.','Go and see Halden. I would come, but it is the stairs.']],
   ['o6',t=>t.beat.chair,['Second always sat like that. Both hands on the rests, as if the chair might leave.','We sat next to each other for eleven years. We voted the same way every time. I would rather you didn\'t ask which way.']],
   ['o5',t=>t.played>=TAPES.length,['Third chair. That was mine. I kept the minutes. I voted for all of it, and I would vote for it again.','We said we would come round and wake everybody. Then there were seven of us, and then there were four.','So I took one loose myself. It took me nine tries. You are the ninth.','Don\'t thank me. Finish it.']],
   ['o8',t=>t.beat.master,['He wrote to me every week. The ships are ready. The ships are ready. I had a drawer for it.','I never wrote back. What would I have put.']],
   ['o9',t=>t.beat.osei,['He asked me to sit still, the first time. He had cold hands and very good manners. He said I would hear it and not feel it.','He was half right.']],
   ['p0',t=>t.beat.gardener,['We gave him the park so he would stop asking. He wanted to know what to do with the ones that didn\'t hold.','I wrote down: compost. It was late. I thought it was a joke.']],
   ['o7',t=>turnt(t),['So you have seen it come up through the plate. We sat in that room for four hundred days and told each other that it couldn\'t.','I said there was wind again. For about an hour I thought that was good news.','He kept his name, your headsman. I only ever heard of one other who did. Ask me about that some other time.']]],
  idle:['You can hear the wind on this frequency. There is wind again. Nobody told me when it started.','Somebody comes in and dusts the chair. I have never caught them at it.','I leave the set on. It is something to be next to.']}};

// what they ask of you. need = how many, a list = one after the other. find = something hidden in the next stages, count = something you do out there
const QUESTS={
 tags:{who:'tove',name:'Names for the wall',goal:'name tags off marked machines',need:[3,4,5],
  ask:['The marked ones still wear theirs. You know the ones. They shine a bit wrong.','If you have to put one down, bring me the tag. Not the machine. The tag.'],
  wait:'Row six is nearly full. Row seven has one name in it. I don\'t like how that looks.',
  done:[['I had one of these down as a maybe.','Here. This was on the wall when I got here, and it isn\'t a name.'],['You read them first, don\'t you. Good. Somebody ought to say them out loud, once.'],['That is the row full. I thought it would feel like finishing.']]},
 cores:{who:'halden',name:'The lit part',goal:'lit cores, cut out whole',need:[2,4,6],
  ask:['When one of them is nearly gone there is a light in the middle of it. Slow down. Open it up and take the light out whole.','Bring it here and don\'t shake it. Don\'t ask me yet.'],
  wait:'Warm ones, mind. If it has gone gray you were too slow, and I would rather not know.',
  done:[['Still warm. Good. I will carry it over to the pipe wall myself.','You will see a light on there tonight. Don\'t make a thing of it.'],['Listen to that one. No? Give it a minute. There.'],['The pipe wall is nearly full. They keep the place warmer than the pipe does.']],late:['Put it down there. I am not carrying it across.','Not before I know what I would be carrying it to.']},
 fuses:{who:'pim',name:'Something to look up at',goal:'fuse boxes in far rooms',need:[3],find:'fuse',
  ask:['If you see a gray box with a yellow stripe, that is fuses! They hid them in the dark bits.','I would go, but I am not allowed past the lift.'],
  wait:'Gray box. Yellow stripe. Did you look in the dark bits?',
  done:[['That is all of them! Look up. No, not at me. UP.']]},
 tins:{who:'esk',name:'Three tins',goal:'seed tins in far rooms',need:[3],find:'tin',
  ask:['There were seed tins. Flat ones, paper labels. We packed them away ourselves, so somebody must have thought we would want them.','Three would do. Then I could stop looking at dirt.'],
  wait:'Flat tin, paper label. If it rattles, be nice to it.',
  done:[['That one is a bean. I had forgotten beans. I had forgotten that I knew beans.','Take this. I pressed it out of the leaves. Put it in with your doses. It won\'t fix you, but it will argue with whatever is wrong.']]},
 dog:{who:'corrin',name:'One ear',goal:'find the hound',need:[1],find:'dog',
  ask:['One ear. Answers to Biscuit, or to anything, if you say it kindly. He won\'t bite. He will think about it, but he won\'t.','If you see him, stand next to him. He will do the rest.'],
  wait:'He goes to corners when he is frightened. Far ones.',
  done:[['There he is. There he is. Look at the state of you.','He had a red collar, before. I don\'t know why I said before.','He wants to go with you. He was never any good at wanting a thing quietly.']]},
 spar:{who:'brandt',name:'Down to a quarter',goal:'win once in the pen',need:[1],now:'Step into the pen',
  ask:['You swing as if somebody was chasing you. Come into the pen and do it slowly.','First one down to a quarter stops.'],
  wait:'The pen is behind me. Bring something with an edge.',lose:['No. You looked at the blade. Look at the shoulder.','You were early. Early is worse than late.','Again. I have nowhere to be.','You breathe before you swing. I can hear it from here.'],
  win:['Good. Once more, before I start to think about it.','That is a quarter. Neither of us had to fall over.','You are heavier than last time. So am I. It keeps things fair.','I counted that one. I count all of them.'],
  done:[['Good. You waited for the second one. Nobody waits for the second one.','Here. It is what I do instead of falling over.']]},
 tapes:{who:'oda',name:'Minutes',goal:'Board tapes from sealed rooms',need:[6],
  ask:['There are rooms out there with no doors on them. The Board liked its papers dry.','Bring me whatever you find and play it here. Not out loud in the yard.'],
  wait:'Two sealed rooms to a stage, if they kept to the plan. They always kept to the plan.',done:[]}};

// What each of them is for, in plain words. The stories are riddles, this part never is.
// sign = over the head, job = what they want and where it is, deal = what it pays, one for each time you hand it in, give = when you have it on you, hand = the same once you stand there, rest = when there is nothing left to do
const DEALS={
 mags:{sign:'Gear shop',job:'Sells gear for scrap. At the counter you can also change class and take your points back.',deal:['Gear for scrap']},
 ansel:{sign:'New look',job:'Changes how you look. Any shape and any color, for free. It never changes what a part does.',deal:['Any shape, any color']},
 tove:{sign:'Name tags',job:'Wants the name tags off marked machines, the ones that shine.',deal:['3 name tags for 1 skill point','4 name tags for a module: 30% more damage to marked machines','5 name tags for 3 stat points'],give:'Take the name tags to Tove',hand:'Hand over the name tags',rest:'The wall is full. There is nothing left to bring here.'},
 halden:{sign:'Lit cores',job:'Wants lit cores. Slice a nearly dead machine apart and cut through the light in it.',deal:['2 lit cores for a prototype part','4 lit cores for a module: half again as long to slice a machine apart','6 lit cores for 3 stat points'],give:'Take the lit cores to Halden',hand:'Hand over the lit cores',rest:'Has every core that was needed. There is nothing left to bring here.'},
 brandt:{sign:'Sparring',job:'Fights you in the pen as often as you like, and is always as strong as you are. First one down to a quarter loses.',deal:['Win once for plating: a hit no longer stops your swing'],rest:'Fights you in the pen as often as you like, and is always as strong as you are. First one down to a quarter loses.'},
 pim:{sign:'Fuses',job:'Wants fuse boxes, gray with a yellow stripe. They are in the far rooms of every stage.',deal:['3 fuse boxes and your energy comes back 15% faster'],give:'Take the fuse boxes to Pim',hand:'Hand over the fuse boxes',rest:'The lights are on, and your energy comes back 15% faster for good.'},
 esk:{sign:'Seed tins',job:'Wants flat tins with paper labels. They are in the far rooms of every stage.',deal:['3 seed tins and you carry one more dose'],give:'Take the seed tins to Esk',hand:'Hand over the seed tins',rest:'The beans are up, and you carry one more dose for good.'},
 corrin:{sign:'Lost hound',job:'Lost a hound out there. It hides in a far room. Stand next to it until it trusts you.',deal:['Find the hound and it fights for you'],give:'Tell Corrin the hound is found',hand:'Say that the hound is found',rest:'Has the hound back, and it fights for you.'},
 oda:{sign:'Tapes',job:'Plays the Board tapes. They are in the sealed rooms, two to a stage.',deal:['1 stat point for each tape'],give:'Play the tapes at the booth',hand:'Play the tapes you found',rest:'You have heard every tape there is.'}};

// off the necks of marked machines: name, post, and whatever somebody stamped underneath
const TAGS=[['MARIT OLSSON','signals','Hums when it is cold.'],['J. ABARA','welding','Left-handed. Let him.'],['PETRA LINDE','night shift','Do not wake before six.'],['TOMAS REY','cranes','Afraid of heights. Went anyway.'],['IDA AND SOREN KVIST','hauling','Kept together.'],['UNNAMED','bay nine','Answers to whistling.'],
 ['LEV ANTONOV','foundry','Has a daughter in the next row.'],['HANNE MOE','clerk','Asked for a window.'],['DR. A. OSEI','intake','Signed his own.'],['RUTH CALLOWAY','school four','Twenty-six in one row. She went last.'],['NO. 4411','none given','Would not give a name. Cried.'],['SAMUEL ITO','kitchens','Still salts things.'],
 ['ELIN BERG','none','Small seat.'],['G. PAPADAKIS','ferries','Sings.'],['NOOR HADDAD','survey','Keep away from water.'],['WIM DE VRIES','rail','Nineteen years without a day off. Wanted one.'],['KOFI MENSAH','gate two','Held the door.'],['OLD JENSEN','none','Too old, they said. Stood in the line every morning.'],
 ['MILO','second row','Wants the light left on.'],['I. SANTOS','divers','Knows how long a breath is.'],['THE BAKER','bread','Nobody knew the name. Everybody knew the bread.'],['ASTRID FALK','records','Brought her own blanket.'],['THE TWINS, 2 OF 2','laundry','Ask after 1 of 2.'],['BRAM','crossing guard','Still puts his hand up.']];
// The Board's own papers, in the order they turn up
const TAPES=[['4TH SITTING','Present: nine.\nItem one, the second ward. Finished by noon, children first.\nItem two, noise from the second ward. The Board will meet in another building.'],
 ['11TH SITTING','Present: nine.\nItem one, the porters ask what the seats are for. Refused.\nItem two, the porters. Added to Thursday.'],
 ['19TH SITTING','Present: nine.\nItem one, sky. No change, and none to be expected in the life of anybody in this room.\nItem two, the seal over Concession Nine. It will not hold. The ninth chair asked for how long.\nItem three, whether to tell them. Nine against.'],
 ['26TH SITTING','Present: seven.\nItem one, Dr. Osei reports that it holds. The oldest has gone three winters without food or a cough.\nHe was asked whether she knows. He said she hums.'],
 ['31ST SITTING','Present: four.\nItem one, seats. Forty-one thousand and six.\nItem two, people still in the corridor. Forty-one thousand and ten.\nItem three, the Board\'s own places. Struck out. All in favour.'],
 ['22ND SITTING','Present: eight.\nItem one, the ninth chair. Empty since the fire. It stays where it is.\nItem two, the one from the fourth ward, who had changed, and gave a name when asked. Settled at the last sitting. Nine for.\nItem three, whether the name was right. Not discussed.'],
 ['38TH SITTING','Present: two.\nItem one, something is growing between the second plate and the third. The First asks that the minutes call it rust.\nItem two, rust. Noted.'],
 ['34TH SITTING','Present: three.\nItem one, the harbor. Eleven ships boarded. There is no water to put under them.\nItem two, the passengers have not been told. The passengers will be told to wait.'],
 ['36TH SITTING','Present: three.\nItem one, the ships have been emptied. It took one night. Most of them did not wake.\nItem two, the harbormaster asks what he is to do now. Keep them ready.'],
 ['LAST SITTING','Present: one.\nItem one, sky. The same color as on the day it turned. There will be no more minutes about the sky.\nItem two, the way back out of the seats. Dr. Osei meant to get to it. He asked what they would be breathing.\nItem three, whoever is reading. Wake them gently. Let them be angry. None of it was done to punish them.']];
// things on the Landing you can walk up to and read. n = lights behind the little doors
const SIGNS={
 pipe:t=>turnt(t)&&t.lights?litNow(t)?[litNow(t)>1?`Only ${litNow(t)} of the little doors still have a light on.`:'One of the little doors still has a light on.','Another one has been pushed open from the inside. What pushed it was about as wide as your hand.']:['No lights. Somebody has hung a tag on every one of the little doors.','All of them are still warm.']:t.lights?[`There ${t.lights>1?`are lights on behind ${t.lights} of the little doors`:'is a light on behind one of the little doors'}. When you lean in, something stops moving.`,'The washing on the line is dry. The shirts are as long as your thumb.']:['The pipe is warm. Somebody has cut a row of little doors along the bottom of the wall, no higher than your ankle.','Nobody is in.'],
 note:t=>['A Board notice behind glass. NOBODY IS LOST. EVERYBODY IS POSTED.','Under it, in chalk: then where is mine'],
 card:t=>['A ration card, nailed up. Week 52 of 52, stamped on both sides.','The back says thank you for your patience.'],
 car:t=>['Car four. It came in full and went out empty, eleven times. After that it stayed.','The seats are still bolted down. You would need a very steady hand to sit in one.'],
 empty:t=>['His machine is standing where he left it. The front of it is open.','There is a coat on the hook inside. It would fit on your finger.','When you step over the line, the blade still comes up.'],
 dog:t=>['He leans on your leg until you give up and scratch him behind the plate.']};
// short lines over the radio, on top of the ones in data.js
Object.assign(RADIO,{
 town:'There is a place called the Landing where nobody takes orders. Any depot will bring you there. Tell Mags I said hello. She won\'t say it back.',
 home:'You made it to the Landing. Take your time. I have.',
 conductor:'One of them is standing with its hand up. When the floor lights, be somewhere else.',
 shade:'I count one more of them than you can see. Put your back against something.',
 bastion:'Four plates, and it only opens them to hit you. So let it try.',
 mower:'That one reaches further than it should. Get inside the blade.',
 headsman:'He is slow with the first one. He is not slow with the second one.',
 tag:'It was wearing a tag. There is a wall for those on the Landing. Ask for Tove.',
 tape:'That is a Board tape. Don\'t play it out there. There is a booth on the Landing.',
 core:'Keep that one warm. Halden collects them. He is on the Landing.',
 dogs:'Leave that one alone. Look at it. It isn\'t working, it is hiding.'});
