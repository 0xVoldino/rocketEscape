import React from 'react';
import type { LevelData } from '../utils/levelSystem';

// Level 1 Environment Options - Coastal launch pad
const renderLevel1Environment = (option: string, progress: number) => {
  switch (option) {
    case 'A': // Option A
      return (
      <div className="environment level-1 option-a">
        <div className="simple-background" />
        <div className="cloud-layer">
          <img src="/cloud.svg" className="cloud cloud-1" alt="" />
          <img src="/cloud.svg" className="cloud cloud-2" alt="" />
          <img src="/cloud.svg" className="cloud cloud-3" alt="" />
          <img src="/cloud.svg" className="cloud cloud-4" alt="" />
        </div>
          {progress > 80 && (
            <div className="launch-effects">
              <div className="sparkles">✨</div>
            </div>
          )}
        </div>
      );

    case 'B': // Option B
      return (
        <div className="environment level-1 option-b">
          <div className="simple-background" />
          <div className="cloud-layer">
          <img src="/cloud.svg" className="cloud cloud-1" alt="" />
          <img src="/cloud.svg" className="cloud cloud-2" alt="" />
          <img src="/cloud.svg" className="cloud cloud-3" alt="" />
          <img src="/cloud.svg" className="cloud cloud-4" alt="" />
          </div>
          {progress > 80 && (
            <div className="launch-effects">
              <div className="sparkles">✨</div>
            </div>
          )}
        </div>
      );

    case 'C': // Option C
      return (
        <div className="environment level-1 option-c">
          <div className="simple-background" />
          <div className="cloud-layer">
          <img src="/cloud.svg" className="cloud cloud-1" alt="" />
          <img src="/cloud.svg" className="cloud cloud-2" alt="" />
          <img src="/cloud.svg" className="cloud cloud-3" alt="" />
          <img src="/cloud.svg" className="cloud cloud-4" alt="" />
          </div>
          {progress > 80 && (
            <div className="launch-effects">
              <div className="sparkles">✨</div>
            </div>
          )}
        </div>
      );

    case 'D': // Option D
      return (
        <div className="environment level-1 option-d">
          <div className="simple-background" />
          <div className="cloud-layer">
          <img src="/cloud.svg" className="cloud cloud-1" alt="" />
          <img src="/cloud.svg" className="cloud cloud-2" alt="" />
          <img src="/cloud.svg" className="cloud cloud-3" alt="" />
          <img src="/cloud.svg" className="cloud cloud-4" alt="" />
          </div>
          {progress > 80 && (
            <div className="launch-effects">
              <div className="sparkles">✨</div>
            </div>
          )}
        </div>
      );

    case 'E': // Option E
      return (
        <div className="environment level-1 option-e">
          <div className="simple-background" />
          <div className="cloud-layer">
          <img src="/cloud.svg" className="cloud cloud-1" alt="" />
          <img src="/cloud.svg" className="cloud cloud-2" alt="" />
          <img src="/cloud.svg" className="cloud cloud-3" alt="" />
          <img src="/cloud.svg" className="cloud cloud-4" alt="" />
          </div>
          {progress > 80 && (
            <div className="launch-effects">
              <div className="sparkles">✨</div>
            </div>
          )}
        </div>
      );

    default:
      return (
        <div className="environment level-1">
          <div className="simple-background" />
        </div>
      );
  }
};

// Level 2 Environment Options - Earth view from space
const renderLevel2Environment = (option: string) => {
  switch (option) {
    case 'A': // Option A
      return (
        <div className="environment level-2 option-a">
          <div className="simple-background" />
          <div className="wind-effects">
            <div className="wind-stream stream-1" />
            <div className="wind-stream stream-2" />
            <div className="wind-stream stream-3" />
          </div>
          <div className="cloud-layer">
            <img src="/cloud.svg" className="cloud cloud-1" alt="" />
            <img src="/cloud.svg" className="cloud cloud-2" alt="" />
          </div>
        </div>
      );

    case 'B': // Option B
      return (
        <div className="environment level-2 option-b">
          <div className="simple-background" />
          <div className="wind-effects">
            <div className="wind-stream stream-1" />
            <div className="wind-stream stream-2" />
            <div className="wind-stream stream-3" />
          </div>
          <div className="cloud-layer">
            <img src="/cloud.svg" className="cloud cloud-1" alt="" />
            <img src="/cloud.svg" className="cloud cloud-2" alt="" />
          </div>
        </div>
      );

    case 'C': // Option C
      return (
        <div className="environment level-2 option-c">
          <div className="simple-background" />
          <div className="wind-effects">
            <div className="wind-stream stream-1" />
            <div className="wind-stream stream-2" />
            <div className="wind-stream stream-3" />
          </div>
          <div className="cloud-layer">
            <img src="/cloud.svg" className="cloud cloud-1" alt="" />
            <img src="/cloud.svg" className="cloud cloud-2" alt="" />
          </div>
        </div>
      );

    case 'D': // Option D
      return (
        <div className="environment level-2 option-d">
          <div className="simple-background" />
          <div className="wind-effects">
            <div className="wind-stream stream-1" />
            <div className="wind-stream stream-2" />
            <div className="wind-stream stream-3" />
          </div>
          <div className="cloud-layer">
            <img src="/cloud.svg" className="cloud cloud-1" alt="" />
            <img src="/cloud.svg" className="cloud cloud-2" alt="" />
          </div>
        </div>
      );

    case 'E': // Option E
      return (
        <div className="environment level-2 option-e">
          <div className="simple-background" />
          <div className="wind-effects">
            <div className="wind-stream stream-1" />
            <div className="wind-stream stream-2" />
            <div className="wind-stream stream-3" />
          </div>
          <div className="cloud-layer">
            <img src="/cloud.svg" className="cloud cloud-1" alt="" />
            <img src="/cloud.svg" className="cloud cloud-2" alt="" />
          </div>
        </div>
      );

    default:
      return (
        <div className="environment level-2">
          <div className="simple-background" />
        </div>
      );
  }
};

// Level 3 Environment Options - Empty space
const renderLevel3Environment = (option: string) => {
  switch (option) {
    case 'A': // Option A
      return (
        <div className="environment level-3 option-a">
          <div className="simple-background" />
          <div className="space-elements">
            <div className="shiny-sun" />
            <div className="distant-moon" />
            <div className="stars-field">
              <div className="star star-1" />
              <div className="star star-2" />
              <div className="star star-3" />
              <div className="star star-4" />
              <div className="star star-5" />
            </div>
          </div>
        </div>
      );

    case 'B': // Option B
      return (
        <div className="environment level-3 option-b">
          <div className="simple-background" />
          <div className="space-elements">
            <div className="shiny-sun sun-alt" />
            <div className="distant-moon moon-alt" />
            <div className="stars-field">
              <div className="star star-alt-1" />
              <div className="star star-alt-2" />
              <div className="star star-alt-3" />
              <div className="star star-alt-4" />
              <div className="star star-alt-5" />
            </div>
          </div>
        </div>
      );

    case 'C': // Option C
      return (
        <div className="environment level-3 option-c">
          <div className="simple-background" />
          <div className="space-elements">
            <div className="shiny-sun" />
            <div className="distant-moon" />
            <div className="stars-field">
              <div className="star star-1" />
              <div className="star star-2" />
              <div className="star star-3" />
              <div className="star star-4" />
              <div className="star star-5" />
            </div>
          </div>
        </div>
      );

    case 'D': // Option D
      return (
        <div className="environment level-3 option-d">
          <div className="simple-background" />
          <div className="space-elements">
            <div className="shiny-sun" />
            <div className="distant-moon" />
            <div className="stars-field">
              <div className="star star-1" />
              <div className="star star-2" />
              <div className="star star-3" />
              <div className="star star-4" />
              <div className="star star-5" />
            </div>
          </div>
        </div>
      );

    case 'E': // Option E
      return (
        <div className="environment level-3 option-e">
          <div className="simple-background" />
          <div className="space-elements">
            <div className="shiny-sun" />
            <div className="distant-moon" />
            <div className="stars-field">
              <div className="star star-1" />
              <div className="star star-2" />
              <div className="star star-3" />
              <div className="star star-4" />
              <div className="star star-5" />
            </div>
          </div>
        </div>
      );

    default:
      return (
        <div className="environment level-3">
          <div className="simple-background" />
        </div>
      );
  }
};

// Level 4 Environment Options - Moon craters
const renderLevel4Environment = (option: string) => {
  switch (option) {
    case 'A': // Option A
      return (
        <div className="environment level-4 option-a">
          <div className="simple-background" />
          <div className="moon-surface">
            <div className="crater crater-1" />
            <div className="crater crater-2" />
            <div className="crater crater-3" />
          </div>
          <div className="dark-space">
            <div className="star star-1" />
            <div className="star star-2" />
            <div className="star star-3" />
          </div>
        </div>
      );

    case 'B': // Option B
      return (
        <div className="environment level-4 option-b">
          <div className="simple-background" />
          <div className="moon-surface">
            <div className="crater crater-alt-1" />
            <div className="crater crater-alt-2" />
            <div className="crater crater-alt-3" />
          </div>
          <div className="dark-space">
            <div className="star star-alt-1" />
            <div className="star star-alt-2" />
            <div className="star star-alt-3" />
          </div>
        </div>
      );

    case 'C': // Option C
      return (
        <div className="environment level-4 option-c">
          <div className="simple-background" />
          <div className="moon-surface">
            <div className="crater crater-var-1" />
            <div className="crater crater-var-2" />
            <div className="crater crater-var-3" />
          </div>
          <div className="dark-space">
            <div className="star star-var-1" />
            <div className="star star-var-2" />
            <div className="star star-var-3" />
          </div>
        </div>
      );

    case 'D': // Option D
      return (
        <div className="environment level-4 option-d">
          <div className="simple-background" />
          <div className="moon-surface">
            <div className="crater crater-diff-1" />
            <div className="crater crater-diff-2" />
            <div className="crater crater-diff-3" />
          </div>
          <div className="dark-space">
            <div className="star star-diff-1" />
            <div className="star star-diff-2" />
            <div className="star star-diff-3" />
          </div>
        </div>
      );

    case 'E': // Option E
      return (
        <div className="environment level-4 option-e">
          <div className="simple-background" />
          <div className="moon-surface">
            <div className="crater crater-unique-1" />
            <div className="crater crater-unique-2" />
            <div className="crater crater-unique-3" />
          </div>
          <div className="dark-space">
            <div className="star star-unique-1" />
            <div className="star star-unique-2" />
            <div className="star star-unique-3" />
          </div>
        </div>
      );

    default:
      return (
        <div className="environment level-4">
          <div className="simple-background" />
        </div>
      );
  }
};

// Level 5 Environment Options - Moon city
const renderLevel5Environment = (option: string) => {
  switch (option) {
    case 'A': // Option A
      return (
        <div className="environment level-5 option-a">
          <div className="simple-background" />
          <div className="moon-surface">
            <div className="crater crater-1" />
            <div className="crater crater-2" />
            <div className="crater crater-3" />
          </div>
          <div className="dark-space">
            <div className="star star-1" />
            <div className="star star-2" />
            <div className="star star-3" />
          </div>
        </div>
      );

    case 'B': // Option B
      return (
        <div className="environment level-5 option-b">
          <div className="simple-background" />
          <div className="moon-surface">
            <div className="crater crater-1" />
            <div className="crater crater-2" />
            <div className="crater crater-3" />
          </div>
          <div className="dark-space">
            <div className="star star-1" />
            <div className="star star-2" />
            <div className="star star-3" />
          </div>
        </div>
      );

    case 'C': // Option C
      return (
        <div className="environment level-5 option-c">
          <div className="simple-background" />
          <div className="moon-surface">
            <div className="crater crater-1" />
            <div className="crater crater-2" />
            <div className="crater crater-3" />
          </div>
          <div className="dark-space">
            <div className="star star-1" />
            <div className="star star-2" />
            <div className="star star-3" />
          </div>
        </div>
      );

    case 'D': // Option D
      return (
        <div className="environment level-5 option-d">
          <div className="simple-background" />
          <div className="moon-surface">
            <div className="crater crater-1" />
            <div className="crater crater-2" />
            <div className="crater crater-3" />
          </div>
          <div className="dark-space">
            <div className="star star-1" />
            <div className="star star-2" />
            <div className="star star-3" />
          </div>
        </div>
      );

    case 'E': // Option E
      return (
        <div className="environment level-5 option-e">
          <div className="simple-background" />
          <div className="moon-surface">
            <div className="crater crater-1" />
            <div className="crater crater-2" />
            <div className="crater crater-3" />
          </div>
          <div className="dark-space">
            <div className="star star-1" />
            <div className="star star-2" />
            <div className="star star-3" />
          </div>
        </div>
      );

    default:
      return (
        <div className="environment level-5">
          <div className="simple-background" />
        </div>
      );
  }
};

// Level 6 Environment Options - Wormhole
const renderLevel6Environment = (option: string) => {
  switch (option) {
    case 'A': // Option A - Deep space with stars
      return (
        <div className="environment level-6 option-a">
          <div className="simple-background" />
          <div className="star star-1"></div>
          <div className="star star-2"></div>
          <div className="star star-3"></div>
          <div className="star star-4"></div>
          <div className="star star-5"></div>
          <div className="star star-6"></div>
          <div className="star star-7"></div>
          <div className="star star-8"></div>
        </div>
      );

    case 'B': // Option B - Space anomaly with stars
      return (
        <div className="environment level-6 option-b">
          <div className="simple-background" />
          <div className="star star-1"></div>
          <div className="star star-2"></div>
          <div className="star star-3"></div>
          <div className="star star-4"></div>
          <div className="star star-5"></div>
          <div className="star star-6"></div>
          <div className="star star-7"></div>
          <div className="star star-8"></div>
        </div>
      );

    case 'C': // Option C - Wormhole with stars
      return (
        <div className="environment level-6 option-c">
          <div className="simple-background" />
          <div className="star star-1"></div>
          <div className="star star-2"></div>
          <div className="star star-3"></div>
          <div className="star star-4"></div>
          <div className="star star-5"></div>
          <div className="star star-6"></div>
          <div className="star star-7"></div>
          <div className="star star-8"></div>
        </div>
      );

    case 'D': // Option D - Distant galaxy with stars
      return (
        <div className="environment level-6 option-d">
          <div className="simple-background" />
          <div className="star star-1"></div>
          <div className="star star-2"></div>
          <div className="star star-3"></div>
          <div className="star star-4"></div>
          <div className="star star-5"></div>
          <div className="star star-6"></div>
          <div className="star star-7"></div>
          <div className="star star-8"></div>
        </div>
      );

    case 'E': // Option E - Alien encounter with stars
      return (
        <div className="environment level-6 option-e">
          <div className="simple-background" />
          <div className="star star-1"></div>
          <div className="star star-2"></div>
          <div className="star star-3"></div>
          <div className="star star-4"></div>
          <div className="star star-5"></div>
          <div className="star star-6"></div>
          <div className="star star-7"></div>
          <div className="star star-8"></div>
        </div>
      );

    default:
      return (
        <div className="environment level-6">
          <div className="simple-background" />
        </div>
      );
  }
};

// Level environment component props
interface LevelEnvironmentProps {
  level: number; // Current level (1-6)
  progress: number; // Progress within level (0-100)
  levelData: LevelData; // Level data from level system
  environmentOption?: string; // Environment variant (A, B, C, D, or E)
}

// Level environment renderer with smooth transitions
const LevelEnvironment: React.FC<LevelEnvironmentProps> = ({ level, progress, levelData, environmentOption = 'A' }) => {
  const renderEnvironment = () => {
    switch (level) {
      case 1: // Coastal launch pad
        return renderLevel1Environment(environmentOption, progress);

      case 2: // Earth view from space
        return renderLevel2Environment(environmentOption);

      case 3: // Empty space
        return renderLevel3Environment(environmentOption);

      case 4: // Moon craters
        return renderLevel4Environment(environmentOption);

      case 5: // Moon city
        return renderLevel5Environment(environmentOption);

      case 6: // Wormhole
        return renderLevel6Environment(environmentOption);

      default:
        return <div className="environment" />;
    }
  };

  return (
    <div className="level-environment">
      {renderEnvironment()}
    </div>
  );
};

export default LevelEnvironment;