// // OOP = Abstraction


// // idea
// interface MediaPlayer {
//   play(): void;
//   pouse(): void;
//   stop(): void;
// }



// // implementation
// class MusicPlayer implements MediaPlayer {
//   play() {
//     console.log('Play Music...')
//   }

//   pouse() {
//       console.log('Music Poused..')
//   }

//   stop(){
//     console.log('Music Stoped')
//   }
// }

// const rahimPlayer = new MusicPlayer();
// rahimPlayer.pouse()





// abdstract

// idea
abstract class MediaPlayer {
  abstract play(): void;
  abstract pause(): void;
  abstract stop(): void;
}


// implementation
class RahimPlayer extends MediaPlayer {
  play(): void {
    console.log('playing Music')
  }

  pause(): void {
      console.log('Music paused...')
  }

  stop(): void {
      console.log('Music Stoped')
  }
}

const rahimPlayer1 = new RahimPlayer();
rahimPlayer1.play()



