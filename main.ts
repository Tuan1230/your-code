input.onPinPressed(TouchPin.P2, function () {
    alarm = true
    while (alarm == true) {
        music.play(music.tonePlayable(349, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
        music.play(music.tonePlayable(494, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    }
})
input.onButtonPressed(Button.AB, function () {
    if (alarm == true) {
        alarm = false
    } else {
        basic.showIcon(IconNames.Yes)
        basic.pause(5000)
        alarm = true
    }
})
let alarm = false
alarm = false
basic.forever(function () {
    while (alarm == true) {
        basic.showIcon(IconNames.Skull)
    }
})
