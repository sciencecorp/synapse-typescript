import { synapse } from "../../src/api/api";
import DiskWriter from "../../src/nodes/disk_writer";

describe("DiskWriter", () => {
  it("round-trips the binary format through the wire", () => {
    const node = new DiskWriter({ filename: "rec", storageDeviceId: 2, format: synapse.DiskWriterFormat.kBinary });
    const wire = synapse.NodeConfig.encode(node.toProto()).finish();
    const back = DiskWriter.fromProto(synapse.NodeConfig.decode(wire));
    expect(back.config.format).toBe(synapse.DiskWriterFormat.kBinary);
  });
});

describe("NodeHealth", () => {
  it("carries in/out rates in bits per second", () => {
    const status = synapse.NodeStatus.decode(
      synapse.NodeStatus.encode({ id: 1, health: { operational: true, inBitsPerSecond: 409600000 } }).finish(),
    );
    expect(status.health?.inBitsPerSecond).toBe(409600000);
  });
});
