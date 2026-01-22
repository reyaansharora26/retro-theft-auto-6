import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface Game3DProps {
  onVehicleChange: (inVehicle: boolean) => void;
  onHealthChange: (health: number) => void;
  onAmmoChange: (ammo: number) => void;
  onMoneyChange: (money: number) => void;
  onWantedChange: (level: number) => void;
  onMissionChange: (mission: string | null) => void;
  onMissionProgress: (progress: number) => void;
}

export function Game3D({ 
  onVehicleChange, 
  onHealthChange, 
  onAmmoChange, 
  onMoneyChange,
  onWantedChange,
  onMissionChange,
  onMissionProgress 
}: Game3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<any>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87ceeb);
    scene.fog = new THREE.Fog(0x87ceeb, 0, 800);

    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      2000
    );

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    containerRef.current.appendChild(renderer.domElement);

    // Lighting - More realistic
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfff4e6, 1.2);
    sunLight.position.set(100, 200, 100);
    sunLight.castShadow = true;
    sunLight.shadow.camera.left = -200;
    sunLight.shadow.camera.right = 200;
    sunLight.shadow.camera.top = 200;
    sunLight.shadow.camera.bottom = -200;
    sunLight.shadow.camera.far = 500;
    sunLight.shadow.mapSize.width = 4096;
    sunLight.shadow.mapSize.height = 4096;
    sunLight.shadow.bias = -0.0001;
    scene.add(sunLight);

    // Hemisphere light for better ambient
    const hemiLight = new THREE.HemisphereLight(0x87ceeb, 0x555555, 0.6);
    scene.add(hemiLight);

    // Ground with texture
    const groundGeometry = new THREE.PlaneGeometry(2000, 2000, 100, 100);
    const groundMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x3a5a3a,
      roughness: 0.9,
      metalness: 0.1
    });
    const ground = new THREE.Mesh(groundGeometry, groundMaterial);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    
    // Add some terrain variation
    const positions = groundGeometry.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      const y = Math.random() * 0.5;
      positions.setY(i, y);
    }
    groundGeometry.computeVertexNormals();
    scene.add(ground);

    // Roads - more realistic
    const roadMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x2a2a2a,
      roughness: 0.7,
      metalness: 0.2
    });
    
    const sidewalkMaterial = new THREE.MeshStandardMaterial({
      color: 0x808080,
      roughness: 0.8
    });

    for (let i = -500; i <= 500; i += 80) {
      // Horizontal roads with sidewalks
      const roadH = new THREE.Mesh(
        new THREE.PlaneGeometry(1000, 12),
        roadMaterial
      );
      roadH.rotation.x = -Math.PI / 2;
      roadH.position.set(0, 0.2, i);
      roadH.receiveShadow = true;
      scene.add(roadH);

      // Sidewalks
      const sidewalk1 = new THREE.Mesh(
        new THREE.PlaneGeometry(1000, 3),
        sidewalkMaterial
      );
      sidewalk1.rotation.x = -Math.PI / 2;
      sidewalk1.position.set(0, 0.3, i + 7.5);
      sidewalk1.receiveShadow = true;
      scene.add(sidewalk1);

      const sidewalk2 = new THREE.Mesh(
        new THREE.PlaneGeometry(1000, 3),
        sidewalkMaterial
      );
      sidewalk2.rotation.x = -Math.PI / 2;
      sidewalk2.position.set(0, 0.3, i - 7.5);
      sidewalk2.receiveShadow = true;
      scene.add(sidewalk2);

      // Vertical roads
      const roadV = new THREE.Mesh(
        new THREE.PlaneGeometry(12, 1000),
        roadMaterial
      );
      roadV.rotation.x = -Math.PI / 2;
      roadV.position.set(i, 0.2, 0);
      roadV.receiveShadow = true;
      scene.add(roadV);
    }

    // Road markings
    const markingMaterial = new THREE.MeshBasicMaterial({ color: 0xffff00 });
    for (let i = -500; i <= 500; i += 80) {
      for (let j = -500; j <= 500; j += 25) {
        const marking = new THREE.Mesh(
          new THREE.PlaneGeometry(0.4, 6),
          markingMaterial
        );
        marking.rotation.x = -Math.PI / 2;
        marking.position.set(i, 0.25, j);
        scene.add(marking);
      }
    }

    // Realistic Buildings with varied architecture
    const buildingData: any[] = [];
    for (let i = 0; i < 120; i++) {
      const width = 15 + Math.random() * 30;
      const height = 20 + Math.random() * 100;
      const depth = 15 + Math.random() * 30;
      const wallThickness = 0.5;

      const building = new THREE.Group();

      const buildingColor = new THREE.Color().setHSL(0.1, 0.2 + Math.random() * 0.1, 0.3 + Math.random() * 0.2);
      const buildingMaterial = new THREE.MeshStandardMaterial({
        color: buildingColor,
        roughness: 0.7,
        metalness: 0.3
      });

      // Create hollow building with 4 walls instead of solid box
      // Front wall
      const frontWall = new THREE.Mesh(
        new THREE.BoxGeometry(width, height, wallThickness),
        buildingMaterial
      );
      frontWall.position.z = depth / 2;
      frontWall.castShadow = true;
      frontWall.receiveShadow = true;
      building.add(frontWall);

      // Back wall
      const backWall = new THREE.Mesh(
        new THREE.BoxGeometry(width, height, wallThickness),
        buildingMaterial
      );
      backWall.position.z = -depth / 2;
      backWall.castShadow = true;
      backWall.receiveShadow = true;
      building.add(backWall);

      // Left wall
      const leftWall = new THREE.Mesh(
        new THREE.BoxGeometry(wallThickness, height, depth),
        buildingMaterial
      );
      leftWall.position.x = -width / 2;
      leftWall.castShadow = true;
      leftWall.receiveShadow = true;
      building.add(leftWall);

      // Right wall
      const rightWall = new THREE.Mesh(
        new THREE.BoxGeometry(wallThickness, height, depth),
        buildingMaterial
      );
      rightWall.position.x = width / 2;
      rightWall.castShadow = true;
      rightWall.receiveShadow = true;
      building.add(rightWall);

      // Add floors (interior levels)
      const floorMaterial = new THREE.MeshStandardMaterial({
        color: 0x555555,
        roughness: 0.8,
        metalness: 0.2
      });

      const numFloors = Math.floor(height / 5);
      for (let f = 0; f < numFloors; f++) {
        const floorMesh = new THREE.Mesh(
          new THREE.BoxGeometry(width - wallThickness * 2, 0.3, depth - wallThickness * 2),
          floorMaterial
        );
        floorMesh.position.y = -height / 2 + f * 5;
        floorMesh.receiveShadow = true;
        building.add(floorMesh);
      }

      // Ceiling/Roof
      const roof = new THREE.Mesh(
        new THREE.BoxGeometry(width, wallThickness, depth),
        buildingMaterial
      );
      roof.position.y = height / 2;
      roof.castShadow = true;
      roof.receiveShadow = true;
      building.add(roof);

      // Add entrance door on front wall
      const doorWidth = 3;
      const doorHeight = 4;
      const doorMaterial = new THREE.MeshStandardMaterial({
        color: 0x3a1f0a,
        roughness: 0.9,
        metalness: 0.1
      });

      const door = new THREE.Mesh(
        new THREE.BoxGeometry(doorWidth, doorHeight, wallThickness + 0.2),
        doorMaterial
      );
      door.position.set(0, -height / 2 + doorHeight / 2, depth / 2);
      building.add(door);

      // Door frame
      const frameMaterial = new THREE.MeshStandardMaterial({
        color: 0x888888,
        roughness: 0.5,
        metalness: 0.5
      });

      const doorFrame = new THREE.Mesh(
        new THREE.BoxGeometry(doorWidth + 0.5, doorHeight + 0.5, wallThickness + 0.3),
        frameMaterial
      );
      doorFrame.position.set(0, -height / 2 + doorHeight / 2, depth / 2);
      building.add(doorFrame);

      // Interior walls (some rooms/partitions)
      const interiorWallMaterial = new THREE.MeshStandardMaterial({
        color: 0xcccccc,
        roughness: 0.8,
        metalness: 0.1
      });

      // Add a few interior walls randomly
      if (width > 20 && Math.random() > 0.5) {
        const interiorWall = new THREE.Mesh(
          new THREE.BoxGeometry(wallThickness * 0.8, height, depth * 0.6),
          interiorWallMaterial
        );
        interiorWall.position.x = (Math.random() - 0.5) * (width - 10);
        interiorWall.position.z = (Math.random() - 0.5) * (depth - 10);
        interiorWall.receiveShadow = true;
        building.add(interiorWall);
      }

      // Add some interior furniture/props
      const furnitureMaterial = new THREE.MeshStandardMaterial({
        color: 0x8b4513,
        roughness: 0.7
      });

      // Add a few desks/tables on ground floor
      for (let f = 0; f < Math.floor(Math.random() * 3) + 1; f++) {
        const desk = new THREE.Mesh(
          new THREE.BoxGeometry(3, 1.5, 2),
          furnitureMaterial
        );
        desk.position.set(
          (Math.random() - 0.5) * (width - 8),
          -height / 2 + 0.75,
          (Math.random() - 0.5) * (depth - 8)
        );
        desk.castShadow = true;
        desk.receiveShadow = true;
        building.add(desk);
      }

      // Windows
      const windowMaterial = new THREE.MeshStandardMaterial({ 
        color: Math.random() > 0.3 ? 0xffffcc : 0x000000,
        emissive: Math.random() > 0.3 ? 0xffffaa : 0x000000,
        emissiveIntensity: 0.3,
        roughness: 0.1,
        metalness: 0.9
      });

      for (let floor = 1; floor < height / 5; floor++) {
        for (let window = 0; window < width / 4; window++) {
          // Front windows (skip door area on ground floor)
          if (!(floor === 1 && Math.abs(window * 4 - width / 2) < doorWidth)) {
            const windowMesh = new THREE.Mesh(
              new THREE.PlaneGeometry(2.5, 3),
              windowMaterial
            );
            windowMesh.position.set(
              -width / 2 + 4 + window * 4,
              -height / 2 + 3 + floor * 5,
              depth / 2 + 0.3
            );
            building.add(windowMesh);
          }

          // Back windows
          const windowMesh2 = new THREE.Mesh(
            new THREE.PlaneGeometry(2.5, 3),
            windowMaterial
          );
          windowMesh2.position.set(
            -width / 2 + 4 + window * 4,
            -height / 2 + 3 + floor * 5,
            -depth / 2 - 0.3
          );
          windowMesh2.rotation.y = Math.PI;
          building.add(windowMesh2);
        }
      }

      // Position buildings
      let x = (Math.random() - 0.5) * 900;
      let z = (Math.random() - 0.5) * 900;
      
      x = Math.floor(x / 80) * 80 + (x > 0 ? 25 : -25);
      z = Math.floor(z / 80) * 80 + (z > 0 ? 25 : -25);

      building.position.set(x, height / 2 + 0.3, z);
      scene.add(building);
      buildingData.push({ mesh: building, x, z, width, depth, height, hasInterior: true });
    }

    // CN TOWER - Toronto's Iconic Landmark
    const cnTowerGroup = new THREE.Group();
    
    // Main tower shaft (very tall and slender)
    const towerShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(3, 4, 200, 16),
      new THREE.MeshStandardMaterial({ 
        color: 0xcccccc,
        roughness: 0.4,
        metalness: 0.6
      })
    );
    towerShaft.position.y = 100;
    towerShaft.castShadow = true;
    cnTowerGroup.add(towerShaft);

    // Observation deck (SkyPod)
    const skyPod = new THREE.Mesh(
      new THREE.CylinderGeometry(8, 6, 15, 16),
      new THREE.MeshStandardMaterial({ 
        color: 0x888888,
        roughness: 0.3,
        metalness: 0.7
      })
    );
    skyPod.position.y = 140;
    skyPod.castShadow = true;
    cnTowerGroup.add(skyPod);

    // Windows on observation deck
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2;
      const windowPane = new THREE.Mesh(
        new THREE.PlaneGeometry(2, 10),
        new THREE.MeshStandardMaterial({ 
          color: 0x8888ff,
          transparent: true,
          opacity: 0.6,
          emissive: 0x4444ff,
          emissiveIntensity: 0.3
        })
      );
      windowPane.position.set(
        Math.sin(angle) * 7,
        140,
        Math.cos(angle) * 7
      );
      windowPane.rotation.y = -angle;
      cnTowerGroup.add(windowPane);
    }

    // Main observation level (lower)
    const mainDeck = new THREE.Mesh(
      new THREE.CylinderGeometry(10, 8, 12, 16),
      new THREE.MeshStandardMaterial({ 
        color: 0xaaaaaa,
        roughness: 0.3,
        metalness: 0.7
      })
    );
    mainDeck.position.y = 115;
    mainDeck.castShadow = true;
    cnTowerGroup.add(mainDeck);

    // Windows on main deck
    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * Math.PI * 2;
      const windowPane = new THREE.Mesh(
        new THREE.PlaneGeometry(2.5, 8),
        new THREE.MeshStandardMaterial({ 
          color: 0x8888ff,
          transparent: true,
          opacity: 0.6,
          emissive: 0x4444ff,
          emissiveIntensity: 0.3
        })
      );
      windowPane.position.set(
        Math.sin(angle) * 9,
        115,
        Math.cos(angle) * 9
      );
      windowPane.rotation.y = -angle;
      cnTowerGroup.add(windowPane);
    }

    // Antenna spire
    const antennaSpire = new THREE.Mesh(
      new THREE.CylinderGeometry(0.5, 2, 60, 8),
      new THREE.MeshStandardMaterial({ 
        color: 0xff0000,
        roughness: 0.5,
        metalness: 0.8,
        emissive: 0x330000,
        emissiveIntensity: 0.5
      })
    );
    antennaSpire.position.y = 180;
    antennaSpire.castShadow = true;
    cnTowerGroup.add(antennaSpire);

    // Blinking light at top
    const towerLight = new THREE.PointLight(0xff0000, 2, 100);
    towerLight.position.y = 210;
    cnTowerGroup.add(towerLight);

    // Base structure
    const cnBase = new THREE.Mesh(
      new THREE.CylinderGeometry(15, 20, 8, 16),
      new THREE.MeshStandardMaterial({ 
        color: 0x999999,
        roughness: 0.6,
        metalness: 0.4
      })
    );
    cnBase.position.y = 4;
    cnBase.castShadow = true;
    cnBase.receiveShadow = true;
    cnTowerGroup.add(cnBase);

    // Position CN Tower in the city (Entertainment District area)
    cnTowerGroup.position.set(250, 0, -100);
    scene.add(cnTowerGroup);

    // Player character - more detailed
    const playerGroup = new THREE.Group();
    
    // Body
    const bodyGeometry = new THREE.CapsuleGeometry(0.5, 1.5, 4, 8);
    const bodyMaterial = new THREE.MeshStandardMaterial({ color: 0x2244aa, roughness: 0.7 });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.castShadow = true;
    playerGroup.add(body);

    // Head
    const headGeometry = new THREE.SphereGeometry(0.4, 16, 16);
    const headMaterial = new THREE.MeshStandardMaterial({ color: 0xffdbac, roughness: 0.6 });
    const head = new THREE.Mesh(headGeometry, headMaterial);
    head.position.y = 1.5;
    head.castShadow = true;
    playerGroup.add(head);

    // Arms
    const armGeometry = new THREE.CapsuleGeometry(0.15, 0.8, 4, 8);
    const armMaterial = new THREE.MeshStandardMaterial({ color: 0xffdbac, roughness: 0.6 });
    
    const leftArm = new THREE.Mesh(armGeometry, armMaterial);
    leftArm.position.set(-0.6, 0.3, 0);
    leftArm.rotation.z = 0.3;
    leftArm.castShadow = true;
    playerGroup.add(leftArm);

    const rightArm = new THREE.Mesh(armGeometry, armMaterial);
    rightArm.position.set(0.6, 0.3, 0);
    rightArm.rotation.z = -0.3;
    rightArm.castShadow = true;
    playerGroup.add(rightArm);

    // Weapon
    const weaponGroup = new THREE.Group();
    const gunBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.15, 0.15, 0.8),
      new THREE.MeshStandardMaterial({ color: 0x222222, metalness: 0.8, roughness: 0.3 })
    );
    gunBody.castShadow = true;
    weaponGroup.add(gunBody);

    const gunHandle = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.3, 0.15),
      new THREE.MeshStandardMaterial({ color: 0x4a2511, roughness: 0.8 })
    );
    gunHandle.position.set(0, -0.2, -0.15);
    gunHandle.castShadow = true;
    weaponGroup.add(gunHandle);

    weaponGroup.position.set(0.5, 0.3, 0.3);
    weaponGroup.rotation.y = -Math.PI / 4;
    playerGroup.add(weaponGroup);

    playerGroup.position.set(0, 2, 0);
    scene.add(playerGroup);

    // Create multiple vehicles - more realistic
    const vehicles: any[] = [];
    const vehicleColors = [0xff0000, 0x00ff00, 0x0000ff, 0xffff00, 0xff00ff, 0x00ffff, 0xffffff, 0x000000, 0xffa500, 0x800080];
    const vehicleModels = ['sedan', 'suv', 'sports', 'truck'];

    for (let i = 0; i < 20; i++) {
      const vehicleGroup = new THREE.Group();
      const model = vehicleModels[Math.floor(Math.random() * vehicleModels.length)];
      
      let bodyWidth = 4, bodyHeight = 1.5, bodyLength = 8;
      
      if (model === 'suv') {
        bodyHeight = 2;
        bodyWidth = 4.5;
      } else if (model === 'sports') {
        bodyHeight = 1.2;
        bodyLength = 7;
        bodyWidth = 4.2;
      } else if (model === 'truck') {
        bodyLength = 10;
        bodyWidth = 4.5;
        bodyHeight = 2.2;
      }

      // Car body
      const carBody = new THREE.Mesh(
        new THREE.BoxGeometry(bodyWidth, bodyHeight, bodyLength),
        new THREE.MeshStandardMaterial({ 
          color: vehicleColors[Math.floor(Math.random() * vehicleColors.length)],
          roughness: 0.3,
          metalness: 0.8
        })
      );
      carBody.position.y = 1;
      carBody.castShadow = true;
      vehicleGroup.add(carBody);

      // Car top/cabin
      const carTop = new THREE.Mesh(
        new THREE.BoxGeometry(bodyWidth - 0.5, bodyHeight * 0.8, bodyLength * 0.5),
        new THREE.MeshStandardMaterial({ 
          color: 0x111111,
          roughness: 0.2,
          metalness: 0.7,
          transparent: true,
          opacity: 0.3
        })
      );
      carTop.position.y = bodyHeight + bodyHeight * 0.4;
      carTop.position.z = -0.5;
      carTop.castShadow = true;
      vehicleGroup.add(carTop);

      // Wheels
      const wheelGeometry = new THREE.CylinderGeometry(0.6, 0.6, 0.6, 16);
      const wheelMaterial = new THREE.MeshStandardMaterial({ color: 0x0a0a0a, roughness: 0.9 });
      
      const wheelPositions = [
        { x: -bodyWidth / 2 - 0.2, y: 0.6, z: bodyLength / 3 },
        { x: bodyWidth / 2 + 0.2, y: 0.6, z: bodyLength / 3 },
        { x: -bodyWidth / 2 - 0.2, y: 0.6, z: -bodyLength / 3 },
        { x: bodyWidth / 2 + 0.2, y: 0.6, z: -bodyLength / 3 }
      ];

      wheelPositions.forEach((wPos) => {
        const wheel = new THREE.Mesh(wheelGeometry, wheelMaterial);
        wheel.rotation.z = Math.PI / 2;
        wheel.position.set(wPos.x, wPos.y, wPos.z);
        wheel.castShadow = true;
        vehicleGroup.add(wheel);

        // Rim
        const rim = new THREE.Mesh(
          new THREE.CylinderGeometry(0.3, 0.3, 0.65, 8),
          new THREE.MeshStandardMaterial({ color: 0xcccccc, metalness: 0.9, roughness: 0.1 })
        );
        rim.rotation.z = Math.PI / 2;
        rim.position.set(wPos.x, wPos.y, wPos.z);
        vehicleGroup.add(rim);
      });

      // Headlights
      const headlightMaterial = new THREE.MeshStandardMaterial({
        color: 0xffffaa,
        emissive: 0xffffaa,
        emissiveIntensity: 0.5
      });
      
      const headlight1 = new THREE.Mesh(
        new THREE.BoxGeometry(0.4, 0.3, 0.2),
        headlightMaterial
      );
      headlight1.position.set(-bodyWidth / 2 + 0.5, 1, bodyLength / 2 + 0.1);
      vehicleGroup.add(headlight1);

      const headlight2 = headlight1.clone();
      headlight2.position.x = bodyWidth / 2 - 0.5;
      vehicleGroup.add(headlight2);

      // Random position on roads
      const roadPositions = [];
      for (let r = -500; r <= 500; r += 80) {
        roadPositions.push({ x: r, z: Math.random() * 800 - 400 });
        roadPositions.push({ x: Math.random() * 800 - 400, z: r });
      }
      const pos = roadPositions[Math.floor(Math.random() * roadPositions.length)];
      vehicleGroup.position.set(pos.x, 0, pos.z);
      vehicleGroup.rotation.y = Math.random() * Math.PI * 2;
      
      scene.add(vehicleGroup);
      vehicles.push({ 
        mesh: vehicleGroup, 
        model,
        speed: 0,
        targetSpeed: 0.1 + Math.random() * 0.2,
        isAI: true
      });
    }

    // NPCs - Pedestrians
    const npcs: any[] = [];
    for (let i = 0; i < 30; i++) {
      const npcGroup = new THREE.Group();
      
      // Body
      const npcBody = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.4, 1.2, 4, 8),
        new THREE.MeshStandardMaterial({ 
          color: new THREE.Color().setHSL(Math.random(), 0.5, 0.4),
          roughness: 0.8
        })
      );
      npcBody.castShadow = true;
      npcGroup.add(npcBody);

      // Head
      const npcHead = new THREE.Mesh(
        new THREE.SphereGeometry(0.35, 12, 12),
        new THREE.MeshStandardMaterial({ color: 0xffdbac, roughness: 0.6 })
      );
      npcHead.position.y = 1.2;
      npcHead.castShadow = true;
      npcGroup.add(npcHead);

      // Random position on sidewalks
      let x = (Math.random() - 0.5) * 900;
      let z = (Math.random() - 0.5) * 900;
      x = Math.floor(x / 80) * 80 + (Math.random() > 0.5 ? 10 : -10);
      z = Math.floor(z / 80) * 80 + (Math.random() > 0.5 ? 10 : -10);
      
      npcGroup.position.set(x, 1.5, z);
      npcGroup.rotation.y = Math.random() * Math.PI * 2;
      scene.add(npcGroup);

      npcs.push({
        mesh: npcGroup,
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.05,
          0,
          (Math.random() - 0.5) * 0.05
        ),
        health: 100,
        changeDirectionTimer: Math.random() * 200
      });
    }

    // Muzzle flash for shooting
    const muzzleFlash = new THREE.PointLight(0xffaa00, 5, 10);
    muzzleFlash.visible = false;
    scene.add(muzzleFlash);

    // Bullet tracers
    const bullets: any[] = [];

    // Mission markers
    const missionMarkers: any[] = [];
    const missionLocations = [
      { x: 100, z: 100, mission: 'Financial District Heist', type: 'heist' },
      { x: -150, z: 200, mission: 'Gardiner Expressway Race', type: 'race' },
      { x: 250, z: -100, mission: 'CN Tower Assassination', type: 'assassination' }
    ];

    missionLocations.forEach((loc) => {
      const marker = new THREE.Mesh(
        new THREE.CylinderGeometry(2, 0, 5, 4),
        new THREE.MeshBasicMaterial({ 
          color: 0xff00ff,
          transparent: true,
          opacity: 0.7
        })
      );
      marker.position.set(loc.x, 5, loc.z);
      marker.rotation.y = Math.PI / 4;
      scene.add(marker);
      missionMarkers.push({ mesh: marker, ...loc, active: true });
    });

    // Game state
    const gameState = {
      player: {
        position: new THREE.Vector3(0, 2, 0),
        velocity: new THREE.Vector3(0, 0, 0),
        rotation: 0,
        speed: 0.2,
        runSpeed: 0.4,
        health: 100,
        maxHealth: 100,
        inVehicle: false,
        currentVehicle: null as any,
        weapon: 'pistol',
        ammo: 30,
        maxAmmo: 30,
        money: 0,
        wantedLevel: 0,
        wantedTimer: 0
      },
      camera: {
        distance: 12,
        height: 6,
        angle: 0,
        pitch: 0.3,
      },
      mission: {
        current: null as any,
        progress: 0,
        targets: [] as any[],
        targetCount: 0
      },
      keys: {} as any,
      mouse: { x: 0, y: 0, buttons: 0 },
      pointerLocked: false,
      time: 0
    };

    // Input handling
    const onKeyDown = (e: KeyboardEvent) => {
      gameState.keys[e.key.toLowerCase()] = true;
      
      // Enter/Exit vehicle
      if (e.key.toLowerCase() === 'e') {
        if (!gameState.player.inVehicle) {
          vehicles.forEach((vehicle) => {
            const distance = gameState.player.position.distanceTo(vehicle.mesh.position);
            if (distance < 6) {
              gameState.player.inVehicle = true;
              gameState.player.currentVehicle = vehicle;
              vehicle.isAI = false;
              playerGroup.visible = false;
              onVehicleChange(true);
            }
          });
        } else {
          gameState.player.inVehicle = false;
          gameState.player.position.copy(gameState.player.currentVehicle.mesh.position);
          gameState.player.position.y = 2;
          playerGroup.position.copy(gameState.player.position);
          playerGroup.visible = true;
          gameState.player.currentVehicle.isAI = true;
          gameState.player.currentVehicle = null;
          onVehicleChange(false);
        }
      }

      // Accept mission
      if (e.key.toLowerCase() === 'f' && !gameState.mission.current) {
        missionMarkers.forEach((marker) => {
          if (!marker.active) return;
          const distance = gameState.player.position.distanceTo(marker.mesh.position);
          if (distance < 10) {
            gameState.mission.current = marker;
            gameState.mission.progress = 0;
            marker.active = false;
            marker.mesh.visible = false;
            onMissionChange(marker.mission);

            if (marker.type === 'combat') {
              gameState.mission.targetCount = 5;
              gameState.mission.targets = npcs.slice(0, 5);
            }
          }
        });
      }

      // Reload
      if (e.key.toLowerCase() === 'r') {
        gameState.player.ammo = gameState.player.maxAmmo;
        onAmmoChange(gameState.player.ammo);
      }
    };

    const onKeyUp = (e: KeyboardEvent) => {
      gameState.keys[e.key.toLowerCase()] = false;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (gameState.pointerLocked) {
        gameState.camera.angle -= e.movementX * 0.003;
        gameState.camera.pitch = Math.max(-0.5, Math.min(1, gameState.camera.pitch - e.movementY * 0.002));
      }
    };

    const onMouseDown = (e: MouseEvent) => {
      gameState.mouse.buttons = e.buttons;
    };

    const onMouseUp = () => {
      gameState.mouse.buttons = 0;
    };

    const onClick = () => {
      if (!gameState.pointerLocked) {
        renderer.domElement.requestPointerLock();
      }
    };

    const onPointerLockChange = () => {
      gameState.pointerLocked = document.pointerLockElement === renderer.domElement;
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('keyup', onKeyUp);
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mouseup', onMouseUp);
    renderer.domElement.addEventListener('click', onClick);
    document.addEventListener('pointerlockchange', onPointerLockChange);

    // Shooting function
    function shoot() {
      if (gameState.player.ammo <= 0 || gameState.player.inVehicle) return;

      gameState.player.ammo--;
      onAmmoChange(gameState.player.ammo);

      // Muzzle flash
      muzzleFlash.position.copy(playerGroup.position);
      muzzleFlash.position.y += 1.5;
      muzzleFlash.position.x += Math.sin(playerGroup.rotation.y) * 0.5;
      muzzleFlash.position.z += Math.cos(playerGroup.rotation.y) * 0.5;
      muzzleFlash.visible = true;
      setTimeout(() => { muzzleFlash.visible = false; }, 50);

      // Create bullet
      const bulletGeometry = new THREE.SphereGeometry(0.1);
      const bulletMaterial = new THREE.MeshBasicMaterial({ color: 0xffff00 });
      const bullet = new THREE.Mesh(bulletGeometry, bulletMaterial);
      bullet.position.copy(muzzleFlash.position);
      scene.add(bullet);

      const direction = new THREE.Vector3(
        Math.sin(gameState.camera.angle),
        -gameState.camera.pitch * 0.5,
        Math.cos(gameState.camera.angle)
      ).normalize();

      bullets.push({
        mesh: bullet,
        velocity: direction.multiplyScalar(3),
        life: 100
      });

      // Check for hits
      npcs.forEach((npc) => {
        const distance = bullet.position.distanceTo(npc.mesh.position);
        if (distance < 30) {
          const npcDirection = npc.mesh.position.clone().sub(bullet.position).normalize();
          const bulletDirection = direction.clone();
          if (bulletDirection.dot(npcDirection) > 0.95) {
            npc.health -= 50;
            if (npc.health <= 0) {
              scene.remove(npc.mesh);
              gameState.player.money += 100;
              onMoneyChange(gameState.player.money);
              
              if (gameState.player.wantedLevel < 5) {
                gameState.player.wantedLevel++;
                gameState.player.wantedTimer = 500;
                onWantedChange(gameState.player.wantedLevel);
              }

              // Mission progress
              if (gameState.mission.current?.type === 'combat') {
                if (gameState.mission.targets.includes(npc)) {
                  gameState.mission.progress += 20;
                  onMissionProgress(gameState.mission.progress);
                  
                  if (gameState.mission.progress >= 100) {
                    gameState.player.money += 1000;
                    onMoneyChange(gameState.player.money);
                    gameState.mission.current = null;
                    onMissionChange(null);
                  }
                }
              }
            }
          }
        }
      });
    }

    let shootCooldown = 0;

    // Animation loop
    function animate() {
      requestAnimationFrame(animate);
      gameState.time++;

      // Shooting
      if (gameState.mouse.buttons === 1 && shootCooldown <= 0) {
        shoot();
        shootCooldown = 10;
      }
      if (shootCooldown > 0) shootCooldown--;

      // Update bullets
      for (let i = bullets.length - 1; i >= 0; i--) {
        const bullet = bullets[i];
        bullet.mesh.position.add(bullet.velocity);
        bullet.life--;
        if (bullet.life <= 0) {
          scene.remove(bullet.mesh);
          bullets.splice(i, 1);
        }
      }

      // Wanted level decay
      if (gameState.player.wantedTimer > 0) {
        gameState.player.wantedTimer--;
      } else if (gameState.player.wantedLevel > 0) {
        gameState.player.wantedLevel = Math.max(0, gameState.player.wantedLevel - 0.01);
        onWantedChange(Math.floor(gameState.player.wantedLevel));
      }

      // AI vehicles
      vehicles.forEach((vehicle) => {
        if (!vehicle.isAI) return;
        
        vehicle.mesh.position.x += Math.sin(vehicle.mesh.rotation.y) * vehicle.targetSpeed;
        vehicle.mesh.position.z += Math.cos(vehicle.mesh.rotation.y) * vehicle.targetSpeed;

        // Simple collision avoidance
        if (Math.random() < 0.01) {
          vehicle.mesh.rotation.y += (Math.random() - 0.5) * 0.1;
        }

        // Keep on roads
        if (vehicle.mesh.position.x > 500 || vehicle.mesh.position.x < -500) {
          vehicle.mesh.rotation.y += Math.PI;
        }
        if (vehicle.mesh.position.z > 500 || vehicle.mesh.position.z < -500) {
          vehicle.mesh.rotation.y += Math.PI;
        }
      });

      // NPC movement
      npcs.forEach((npc) => {
        if (npc.health <= 0) return;
        
        npc.changeDirectionTimer--;
        if (npc.changeDirectionTimer <= 0) {
          npc.velocity.set(
            (Math.random() - 0.5) * 0.05,
            0,
            (Math.random() - 0.5) * 0.05
          );
          npc.changeDirectionTimer = 100 + Math.random() * 200;
        }

        npc.mesh.position.add(npc.velocity);
        
        if (npc.velocity.length() > 0.001) {
          npc.mesh.rotation.y = Math.atan2(npc.velocity.x, npc.velocity.z);
        }

        // Keep in bounds
        npc.mesh.position.x = Math.max(-500, Math.min(500, npc.mesh.position.x));
        npc.mesh.position.z = Math.max(-500, Math.min(500, npc.mesh.position.z));
      });

      // Mission markers rotation
      missionMarkers.forEach((marker) => {
        if (marker.active) {
          marker.mesh.rotation.y += 0.02;
          marker.mesh.position.y = 5 + Math.sin(gameState.time * 0.05) * 0.5;
        }
      });

      if (!gameState.player.inVehicle) {
        // Player movement
        const speed = gameState.keys['shift'] ? gameState.player.runSpeed : gameState.player.speed;
        let moveX = 0;
        let moveZ = 0;

        if (gameState.keys['w']) moveZ -= 1;
        if (gameState.keys['s']) moveZ += 1;
        if (gameState.keys['a']) moveX -= 1;
        if (gameState.keys['d']) moveX += 1;

        if (moveX !== 0 || moveZ !== 0) {
          const angle = Math.atan2(moveX, moveZ) + gameState.camera.angle;
          gameState.player.velocity.x = Math.sin(angle) * speed;
          gameState.player.velocity.z = Math.cos(angle) * speed;
        } else {
          gameState.player.velocity.x *= 0.8;
          gameState.player.velocity.z *= 0.8;
        }

        gameState.player.position.add(gameState.player.velocity);
        gameState.player.position.y = 2;

        playerGroup.position.copy(gameState.player.position);
        
        if (moveX !== 0 || moveZ !== 0) {
          playerGroup.rotation.y = gameState.camera.angle;
        }
      } else if (gameState.player.currentVehicle) {
        // Vehicle movement
        const vehicle = gameState.player.currentVehicle;
        let acceleration = 0;
        let steering = 0;

        if (gameState.keys['w']) acceleration = 0.8;
        if (gameState.keys['s']) acceleration = -0.5;
        if (gameState.keys['a']) steering = 0.06;
        if (gameState.keys['d']) steering = -0.06;
        if (gameState.keys[' ']) {
          gameState.player.velocity.multiplyScalar(0.92);
        }

        vehicle.mesh.rotation.y += steering * (Math.abs(gameState.player.velocity.length()) * 0.5);
        
        gameState.player.velocity.x += Math.sin(vehicle.mesh.rotation.y) * acceleration;
        gameState.player.velocity.z += Math.cos(vehicle.mesh.rotation.y) * acceleration;
        gameState.player.velocity.multiplyScalar(0.97);

        // Speed limit
        const maxSpeed = 2;
        if (gameState.player.velocity.length() > maxSpeed) {
          gameState.player.velocity.normalize().multiplyScalar(maxSpeed);
        }

        vehicle.mesh.position.x += gameState.player.velocity.x;
        vehicle.mesh.position.z += gameState.player.velocity.z;
        vehicle.mesh.position.y = 0;

        gameState.player.position.copy(vehicle.mesh.position);
      }

      // Camera follow
      const cameraDistance = gameState.player.inVehicle ? 15 : gameState.camera.distance;
      const cameraHeight = gameState.player.inVehicle ? 7 : gameState.camera.height;

      const cameraX = gameState.player.position.x - Math.sin(gameState.camera.angle) * cameraDistance * Math.cos(gameState.camera.pitch);
      const cameraZ = gameState.player.position.z - Math.cos(gameState.camera.angle) * cameraDistance * Math.cos(gameState.camera.pitch);
      const cameraY = gameState.player.position.y + cameraHeight + Math.sin(gameState.camera.pitch) * cameraDistance;

      camera.position.x += (cameraX - camera.position.x) * 0.1;
      camera.position.y += (cameraY - camera.position.y) * 0.1;
      camera.position.z += (cameraZ - camera.position.z) * 0.1;
      camera.lookAt(gameState.player.position);

      renderer.render(scene, camera);
    }

    animate();

    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    gameRef.current = { scene, camera, renderer, gameState };

    // Cleanup
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('keyup', onKeyUp);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('pointerlockchange', onPointerLockChange);
      window.removeEventListener('resize', handleResize);
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, [onVehicleChange, onHealthChange, onAmmoChange, onMoneyChange, onWantedChange, onMissionChange, onMissionProgress]);

  return <div ref={containerRef} className="w-full h-full" />;
}