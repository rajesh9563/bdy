import { Canvas, useFrame } from '@react-three/fiber'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Group, MathUtils, Mesh, MeshPhysicalMaterial, MeshStandardMaterial } from 'three'
import { Heart, Pause, Play, Sparkles, Upload, Volume2 } from 'lucide-react'
import type { PointerEvent } from 'react'

type Mood = 'idle' | 'wave' | 'react' | 'dance' | 'kiss' | 'celebrate' | 'farewell' | 'singing'

type AudioDrive = {
  level: number
}

const blue = new MeshPhysicalMaterial({
  color: '#78a9c2',
  roughness: 0.44,
  metalness: 0.035,
  clearcoat: 0.24,
  clearcoatRoughness: 0.36,
})
const lightBlue = new MeshPhysicalMaterial({
  color: '#a8cfda',
  roughness: 0.42,
  clearcoat: 0.3,
  clearcoatRoughness: 0.3,
})
const deepBlue = new MeshStandardMaterial({ color: '#405d76', roughness: 0.45 })
const eyeWhite = new MeshStandardMaterial({ color: '#fffaf2', roughness: 0.2 })
const pupilMat = new MeshStandardMaterial({ color: '#263747', roughness: 0.2 })
const pink = new MeshStandardMaterial({ color: '#d99ca7', roughness: 0.62 })
const dark = new MeshStandardMaterial({ color: '#4d3445', roughness: 0.4 })

function Part({
  material,
  position,
  scale,
  geometry = 'sphere',
}: {
  material: MeshStandardMaterial
  position: [number, number, number]
  scale: [number, number, number]
  geometry?: 'sphere' | 'capsule'
}) {
  return (
    <mesh castShadow receiveShadow position={position} scale={scale} material={material}>
      {geometry === 'capsule' ? <capsuleGeometry args={[0.16, 0.5, 5, 10]} /> : <sphereGeometry args={[1, 24, 20]} />}
    </mesh>
  )
}

function CharacterRig({
  mood,
  drive,
  pointer,
  reducedMotion,
}: {
  mood: Mood
  drive: { current: AudioDrive }
  pointer: { current: { x: number; y: number } }
  reducedMotion: boolean
}) {
  const root = useRef<Group>(null)
  const torso = useRef<Group>(null)
  const head = useRef<Group>(null)
  const leftArm = useRef<Group>(null)
  const rightArm = useRef<Group>(null)
  const leftLeg = useRef<Group>(null)
  const rightLeg = useRef<Group>(null)
  const mouth = useRef<Mesh>(null)
  const leftEye = useRef<Group>(null)
  const rightEye = useRef<Group>(null)
  const blink = useRef(0)
  const elapsed = useRef(0)
  const priorMood = useRef(mood)
  const gazeTarget = useRef({ x: 0, y: 0 })

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05)
    elapsed.current += dt
    const t = elapsed.current
    const age = mood === priorMood.current ? t : 0
    if (mood !== priorMood.current) {
      priorMood.current = mood
      elapsed.current = 0
    }

    const idle = reducedMotion && mood === 'idle' ? 0 : 1
    const dance = mood === 'dance' || (mood === 'singing' && drive.current.level > 0.025) ? 1 : 0
    const greeting = mood === 'wave' || mood === 'farewell'
    const excited = mood === 'react' || mood === 'celebrate'
    const smooth = (current: number, target: number) => MathUtils.damp(current, target, 8, dt)
    const sway = Math.sin(t * (dance ? 5.2 : 1.15))
    const bounce = Math.abs(Math.sin(t * 4.7)) * dance * 0.11

    if (root.current) {
      root.current.position.y = smooth(root.current.position.y, -0.35 + Math.sin(t * 1.7) * 0.025 * idle + bounce)
      root.current.rotation.y = smooth(root.current.rotation.y, pointer.current.x * 0.22 + Math.sin(t * 0.5) * 0.07 * idle)
      root.current.rotation.z = smooth(root.current.rotation.z, Math.sin(t * (dance ? 2.6 : 0.8)) * (dance ? 0.11 : 0.025) * idle)
    }
    if (torso.current) {
      torso.current.rotation.z = smooth(torso.current.rotation.z, sway * (dance ? 0.13 : 0.018) * idle)
      torso.current.scale.y = smooth(torso.current.scale.y, 1 + Math.sin(t * 2) * 0.018 * idle + bounce * 0.16)
    }
    if (head.current) {
      head.current.rotation.x = smooth(head.current.rotation.x, pointer.current.y * 0.12 + (mood === 'kiss' ? -0.12 : 0) + Math.sin(t * 0.85) * 0.025 * idle)
      head.current.rotation.y = smooth(head.current.rotation.y, pointer.current.x * 0.12 + (mood === 'react' ? -0.12 : 0))
      head.current.rotation.z = smooth(head.current.rotation.z, mood === 'kiss' ? -0.12 : Math.sin(t * 0.7) * 0.025 * idle)
    }

    const waveAngle = greeting ? Math.sin(Math.min(age * 5, Math.PI * 3)) * 0.45 : 0
    const cheer = mood === 'celebrate' ? -1.05 : 0
    const danceArm = sway * 0.5 * dance
    if (leftArm.current) {
      leftArm.current.rotation.z = smooth(leftArm.current.rotation.z, mood === 'kiss' ? -0.55 : cheer + danceArm * 0.8)
      leftArm.current.rotation.x = smooth(leftArm.current.rotation.x, dance ? Math.sin(t * 5.2) * 0.22 : 0)
    }
    if (rightArm.current) {
      rightArm.current.rotation.z = smooth(rightArm.current.rotation.z, greeting ? 1.8 + waveAngle : mood === 'kiss' ? 0.95 : -cheer * 0.9 - danceArm)
      rightArm.current.rotation.x = smooth(rightArm.current.rotation.x, dance ? Math.cos(t * 5.2) * 0.24 : 0)
    }
    if (leftLeg.current) leftLeg.current.rotation.x = smooth(leftLeg.current.rotation.x, dance ? Math.max(0, sway) * 0.28 : 0)
    if (rightLeg.current) rightLeg.current.rotation.x = smooth(rightLeg.current.rotation.x, dance ? Math.max(0, -sway) * 0.28 : 0)

    const audioMouth = mood === 'singing' ? Math.min(drive.current.level * 2.8, 0.42) : 0
    const happyMouth = excited ? 0.13 : 0
    if (mouth.current) {
      mouth.current.scale.y = smooth(mouth.current.scale.y, 0.035 + audioMouth + happyMouth)
      mouth.current.scale.x = smooth(mouth.current.scale.x, mood === 'singing' ? 0.17 + drive.current.level * 0.08 : 0.19)
    }

    gazeTarget.current.x = smooth(gazeTarget.current.x, pointer.current.x * 0.16)
    gazeTarget.current.y = smooth(gazeTarget.current.y, pointer.current.y * 0.1)
    for (const eye of [leftEye.current, rightEye.current]) {
      if (eye) {
        eye.position.x = smooth(eye.position.x, gazeTarget.current.x)
        eye.position.y = smooth(eye.position.y, gazeTarget.current.y)
      }
    }

    blink.current += dt
    const blinkPhase = blink.current % 4.1
    const blinkScale = !(reducedMotion && mood === 'idle') && blinkPhase > 3.94 ? 0.08 : 1
    if (leftEye.current) leftEye.current.scale.y = smooth(leftEye.current.scale.y, blinkScale)
    if (rightEye.current) rightEye.current.scale.y = smooth(rightEye.current.scale.y, blinkScale)
  })

  return (
    <group ref={root} position={[0, -0.35, 0]}>
      <group ref={leftLeg} position={[-0.25, -0.72, 0]}>
        <Part material={blue} position={[0, -0.22, 0]} scale={[0.17, 0.38, 0.19]} geometry="capsule" />
        <Part material={deepBlue} position={[-0.035, -0.52, 0.08]} scale={[0.24, 0.12, 0.32]} />
      </group>
      <group ref={rightLeg} position={[0.25, -0.72, 0]}>
        <Part material={blue} position={[0, -0.22, 0]} scale={[0.17, 0.38, 0.19]} geometry="capsule" />
        <Part material={deepBlue} position={[0.035, -0.52, 0.08]} scale={[0.24, 0.12, 0.32]} />
      </group>
      <group ref={torso} position={[0, -0.15, 0]}>
        <Part material={blue} position={[0, 0, 0]} scale={[0.48, 0.62, 0.34]} />
        <Part material={lightBlue} position={[0, -0.08, 0.27]} scale={[0.31, 0.39, 0.12]} />
        <group ref={leftArm} position={[-0.43, 0.34, 0]}>
          <Part material={blue} position={[-0.12, -0.24, 0]} scale={[0.17, 0.4, 0.18]} geometry="capsule" />
          <Part material={lightBlue} position={[-0.16, -0.49, 0.02]} scale={[0.14, 0.16, 0.15]} />
        </group>
        <group ref={rightArm} position={[0.43, 0.34, 0]}>
          <Part material={blue} position={[0.12, -0.24, 0]} scale={[0.17, 0.4, 0.18]} geometry="capsule" />
          <Part material={lightBlue} position={[0.16, -0.49, 0.02]} scale={[0.14, 0.16, 0.15]} />
        </group>

        <group ref={head} position={[0, 0.78, 0.02]}>
          <Part material={blue} position={[0, 0.1, 0]} scale={[0.63, 0.57, 0.48]} />
          <group position={[-0.51, 0.22, 0]}>
            <Part material={deepBlue} position={[-0.05, 0.28, 0]} scale={[0.3, 0.2, 0.1]} />
            <Part material={pink} position={[-0.045, 0.28, 0.09]} scale={[0.15, 0.11, 0.025]} />
          </group>
          <group position={[0.51, 0.22, 0]}>
            <Part material={deepBlue} position={[0.05, 0.28, 0]} scale={[0.3, 0.2, 0.1]} />
            <Part material={pink} position={[0.045, 0.28, 0.09]} scale={[0.15, 0.11, 0.025]} />
          </group>
          <group ref={leftEye} position={[-0.23, 0.11, 0.42]}>
            <Part material={eyeWhite} position={[0, 0, 0]} scale={[0.145, 0.17, 0.07]} />
            <Part material={pupilMat} position={[0.015, -0.015, 0.065]} scale={[0.072, 0.09, 0.036]} />
            <Part material={eyeWhite} position={[0.035, 0.025, 0.096]} scale={[0.022, 0.025, 0.012]} />
          </group>
          <group ref={rightEye} position={[0.23, 0.11, 0.42]}>
            <Part material={eyeWhite} position={[0, 0, 0]} scale={[0.145, 0.17, 0.07]} />
            <Part material={pupilMat} position={[-0.015, -0.015, 0.065]} scale={[0.072, 0.09, 0.036]} />
            <Part material={eyeWhite} position={[-0.035, 0.025, 0.096]} scale={[0.022, 0.025, 0.012]} />
          </group>
          <Part material={lightBlue} position={[0, -0.09, 0.49]} scale={[0.085, 0.07, 0.075]} />
          <mesh ref={mouth} position={[0, -0.25, 0.441]} scale={[0.19, 0.035, 0.04]} material={dark}>
            <sphereGeometry args={[1, 20, 12]} />
          </mesh>
          <Part material={pink} position={[0, -0.31, 0.45]} scale={[0.08, 0.025, 0.015]} />
        </group>
      </group>
    </group>
  )
}

export default function CharacterCompanion({
  celebrate,
  farewell,
  visible,
}: {
  celebrate: boolean
  farewell: boolean
  visible: boolean
}) {
  const [mood, setMood] = useState<Mood>(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'idle' : 'wave',
  )
  const [trackName, setTrackName] = useState('')
  const [playing, setPlaying] = useState(false)
  const [status, setStatus] = useState('Say hello')
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const audio = useRef<HTMLAudioElement>(null)
  const audioContext = useRef<AudioContext | null>(null)
  const analyser = useRef<AnalyserNode | null>(null)
  const drive = useRef<AudioDrive>({ level: 0 })
  const blobUrl = useRef('')
  const fileInput = useRef<HTMLInputElement>(null)
  const pointer = useRef({ x: 0, y: 0 })
  const wasCelebrating = useRef(celebrate)
  const wasFarewell = useRef(farewell)

  function trigger(nextMood: Mood, message: string, duration = 1800) {
    setMood(nextMood)
    setStatus(message)
    if (nextMood !== 'singing' && nextMood !== 'dance') {
      window.setTimeout(() => {
        setMood((current) => current === nextMood ? 'idle' : current)
        setStatus((current) => current === message ? 'Here for your little celebration' : current)
      }, duration)
    }
  }

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (reducedMotion) return
    const timer = window.setTimeout(() => {
      setMood((current) => current === 'wave' ? 'idle' : current)
      setStatus((current) => current === 'Say hello' ? 'Here for your little celebration' : current)
    }, 1900)
    return () => window.clearTimeout(timer)
  }, [reducedMotion])

  useEffect(() => {
    // Scene-level interactions intentionally drive this component's animation state.
    // oxlint-disable-next-line react/set-state-in-effect
    if (celebrate && !wasCelebrating.current) trigger('celebrate', 'So happy for you!')
    wasCelebrating.current = celebrate
  }, [celebrate])

  useEffect(() => {
    // The final-scene transition starts the companion's farewell animation.
    // oxlint-disable-next-line react/set-state-in-effect
    if (farewell && !wasFarewell.current) trigger('farewell', 'Until the next adventure')
    wasFarewell.current = farewell
  }, [farewell])

  useEffect(() => () => {
    audio.current?.pause()
    if (blobUrl.current) URL.revokeObjectURL(blobUrl.current)
    void audioContext.current?.close()
  }, [])

  const chooseAudio = (file?: File) => {
    if (!file) return
    if (blobUrl.current) URL.revokeObjectURL(blobUrl.current)
    blobUrl.current = URL.createObjectURL(file)
    setTrackName(file.name)
    setPlaying(false)
    setMood('idle')
    setStatus('Track ready — press play to hear it')
    if (audio.current) {
      audio.current.pause()
      audio.current.src = blobUrl.current
      audio.current.load()
    }
  }

  const toggleAudio = useCallback(async () => {
    const element = audio.current
    if (!element || !trackName) return
    try {
      if (playing) {
        element.pause()
        setPlaying(false)
        setMood('idle')
        setStatus('Music paused')
        return
      }
      if (!audioContext.current) {
        const context = new AudioContext()
        const audioAnalyser = context.createAnalyser()
        audioAnalyser.fftSize = 256
        audioAnalyser.smoothingTimeConstant = 0.78
        const mediaSource = context.createMediaElementSource(element)
        mediaSource.connect(audioAnalyser)
        audioAnalyser.connect(context.destination)
        audioContext.current = context
        analyser.current = audioAnalyser
      }
      await audioContext.current.resume()
      await element.play()
      setPlaying(true)
      setMood('singing')
      setStatus('Singing along — mouth follows the audio level')
    } catch (error) {
      setStatus(`Audio could not play: ${error instanceof Error ? error.message : 'check the selected file'}`)
      setPlaying(false)
      setMood('idle')
    }
  }, [playing, trackName])

  useEffect(() => {
    let frame = 0
    if (!playing) {
      drive.current.level = 0
      return
    }
    const data = new Uint8Array(analyser.current?.frequencyBinCount ?? 0)
    const sample = () => {
      const currentAnalyser = analyser.current
      if (currentAnalyser && data.length) {
        currentAnalyser.getByteFrequencyData(data)
        let total = 0
        for (const value of data) total += value
        drive.current.level = total / data.length / 255
      } else {
        drive.current.level = 0
      }
      frame = requestAnimationFrame(sample)
    }
    frame = requestAnimationFrame(sample)
    return () => cancelAnimationFrame(frame)
  }, [playing])

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    pointer.current.x = Math.max(-1, Math.min(1, ((event.clientX - bounds.left) / bounds.width - 0.5) * 2))
    pointer.current.y = Math.max(-1, Math.min(1, (0.5 - (event.clientY - bounds.top) / bounds.height) * 2))
  }

  const endAudio = () => {
    setPlaying(false)
    setMood('idle')
    setStatus('A lovely little song')
  }

  return (
    <aside className={`companion ${visible ? 'companion-visible' : ''}`} aria-label="Interactive birthday companion">
      <div
        className="companion-canvas"
        onPointerMove={onPointerMove}
        onPointerLeave={() => {
          pointer.current.x = 0
          pointer.current.y = 0
        }}
      >
        <Canvas
          frameloop={visible ? 'always' : 'never'}
          dpr={[1, 1.5]}
          camera={{ position: [0, 0.15, 6], fov: 36 }}
          gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
          aria-label="An original animated blue 3D companion"
          fallback={<div className="companion-fallback">This little scene needs a browser with WebGL enabled.</div>}
        >
          <ambientLight intensity={0.9} />
          <directionalLight position={[3, 5, 5]} intensity={1.5} color="#fff4e8" />
          <pointLight position={[-3, 1, 1]} intensity={6} distance={8} color="#d5b9df" />
          <CharacterRig mood={mood} drive={drive} pointer={pointer} reducedMotion={reducedMotion} />
        </Canvas>
        <span className="companion-aura" aria-hidden="true" />
        <button
          type="button"
          className="character-hitbox"
          onClick={() => trigger('react', 'A little happy wiggle!')}
          aria-label="Make the birthday companion react"
          title="Tap to say hello"
        />
        <div className="companion-status"><Sparkles size={12} /> {status}</div>
      </div>
      <div className="companion-controls">
        <button type="button" onClick={() => trigger('wave', 'A wave just for you!')} aria-label="Wave hello">
          <Heart size={15} /> <span>Wave</span>
        </button>
        <button
          type="button"
          onClick={() => mood === 'dance'
            ? (setMood('idle'), setStatus('Taking a little dance break'))
            : trigger('dance', trackName ? 'Dancing along to your track' : 'A little happy dance!')}
          aria-label={mood === 'dance' ? 'Stop dancing' : 'Dance'}
        >
          <Sparkles size={15} /> <span>{mood === 'dance' ? 'Pause' : 'Dance'}</span>
        </button>
        <button type="button" onClick={() => trigger('kiss', 'A kiss sent your way ♡')} aria-label="Blow a kiss">
          <Heart size={15} fill="currentColor" /> <span>Kiss</span>
        </button>
        <input
          ref={fileInput}
          className="audio-file-input"
          type="file"
          accept="audio/*"
          aria-label="Choose an original or authorized audio track"
          onChange={(event) => chooseAudio(event.target.files?.[0])}
        />
        <button type="button" onClick={() => fileInput.current?.click()} aria-label={trackName ? `Selected track: ${trackName}` : 'Choose an audio track'}>
          <Upload size={15} /> <span>{trackName ? 'Track' : 'Add song'}</span>
        </button>
        {trackName && (
          <button type="button" onClick={() => void toggleAudio()} aria-label={playing ? 'Pause song' : 'Play and sing along'}>
            {playing ? <Pause size={15} /> : <Play size={15} />}
            <span>{playing ? 'Pause' : 'Sing'}</span>
          </button>
        )}
      </div>
      {trackName && (
        <p className="audio-note"><Volume2 size={12} /> {trackName} · amplitude-reactive mouth, not phoneme lip-sync</p>
      )}
      <audio ref={audio} onEnded={endAudio} onPause={() => setPlaying(false)} onPlay={() => setPlaying(true)} />
    </aside>
  )
}
