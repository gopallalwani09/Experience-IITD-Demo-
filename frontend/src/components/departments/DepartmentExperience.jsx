import DepartmentExperienceShell from './DepartmentExperienceShell';
import { DEPT_CONFIGS_PART1 } from './deptConfigsPart1';
import { DEPT_CONFIGS_PART2 } from './deptConfigsPart2';
import {
  CivilStructuralCanvas,
  DesignStudioCanvas,
  ElectricalCircuitCanvas,
  EnergyGridCanvas,
  PowerAutomationCanvas,
  TextileLoomCanvas,
} from './canvases/deptCanvasesPart1';
import {
  MaterialsLatticeCanvas,
  MathTopologyCanvas,
  MechanicalGearsCanvas,
  MechanicsMeshCanvas,
  PhysicsQuantumCanvas,
  PieFactoryCanvas,
} from './canvases/deptCanvasesPart2';
import {
  CivilCrestSvg,
  DesignCrestSvg,
  ElectricalCrestSvg,
  EnergyCrestSvg,
  MaterialsCrestSvg,
  MathCrestSvg,
  MechanicalCrestSvg,
  MechanicsCrestSvg,
  PhysicsCrestSvg,
  PieCrestSvg,
  PowerCrestSvg,
} from './crests/DeptCrests';

const DEPARTMENT_REGISTRY = {
  tt: {
    config: DEPT_CONFIGS_PART1.tt,
    CanvasComponent: TextileLoomCanvas,
    CrestSvgComponent: null,
  },
  ce: {
    config: DEPT_CONFIGS_PART1.ce,
    CanvasComponent: CivilStructuralCanvas,
    CrestSvgComponent: CivilCrestSvg,
  },
  ee: {
    config: DEPT_CONFIGS_PART1.ee,
    CanvasComponent: ElectricalCircuitCanvas,
    CrestSvgComponent: ElectricalCrestSvg,
  },
  ee3: {
    config: DEPT_CONFIGS_PART1.ee3,
    CanvasComponent: PowerAutomationCanvas,
    CrestSvgComponent: PowerCrestSvg,
  },
  ene: {
    config: DEPT_CONFIGS_PART1.ene,
    CanvasComponent: EnergyGridCanvas,
    CrestSvgComponent: EnergyCrestSvg,
  },
  des: {
    config: DEPT_CONFIGS_PART1.des,
    CanvasComponent: DesignStudioCanvas,
    CrestSvgComponent: DesignCrestSvg,
  },
  ecm: {
    config: DEPT_CONFIGS_PART2.ecm,
    CanvasComponent: MechanicsMeshCanvas,
    CrestSvgComponent: MechanicsCrestSvg,
  },
  ep: {
    config: DEPT_CONFIGS_PART2.ep,
    CanvasComponent: PhysicsQuantumCanvas,
    CrestSvgComponent: PhysicsCrestSvg,
  },
  mat: {
    config: DEPT_CONFIGS_PART2.mat,
    CanvasComponent: MaterialsLatticeCanvas,
    CrestSvgComponent: MaterialsCrestSvg,
  },
  mnc: {
    config: DEPT_CONFIGS_PART2.mnc,
    CanvasComponent: MathTopologyCanvas,
    CrestSvgComponent: MathCrestSvg,
  },
  me: {
    config: DEPT_CONFIGS_PART2.me,
    CanvasComponent: MechanicalGearsCanvas,
    CrestSvgComponent: MechanicalCrestSvg,
  },
  pie: {
    config: DEPT_CONFIGS_PART2.pie,
    CanvasComponent: PieFactoryCanvas,
    CrestSvgComponent: PieCrestSvg,
  },
};

export default function DepartmentExperience({
  branch,
  displayTitle,
  lead,
  accent,
  prevBranch,
  nextBranch,
}) {
  const entry = DEPARTMENT_REGISTRY[branch.shortName];
  if (!entry) {
    return null;
  }

  return (
    <DepartmentExperienceShell
      key={branch.shortName}
      branch={branch}
      displayTitle={displayTitle}
      lead={lead}
      accent={accent}
      prevBranch={prevBranch}
      nextBranch={nextBranch}
      config={entry.config}
      CanvasComponent={entry.CanvasComponent}
      CrestSvgComponent={entry.CrestSvgComponent}
    />
  );
}
