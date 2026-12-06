public class CheckpointSequence : MonoBehaviour {
public int checkpointCount=3;
public int lapCount=3;
public int lap=0;
public int nextCheckpoint=1;
void Start(){Events.On("race.checkpoint","Visit");}
void Visit(int index){if(lap>=lapCount||index!=nextCheckpoint)return;nextCheckpoint++;if(nextCheckpoint>checkpointCount){nextCheckpoint=1;lap++;if(lap==lapCount)Events.Emit("race.finish");}}
}
