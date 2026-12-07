import { describe, expect, it, vi } from 'vitest'
import { PingPongComposer } from '../src/renderer/gpu-pass'

describe('scene composition background', () => {
  it.each([
    { clearValue: undefined, alpha: 1 },
    { clearValue: { r: 0, g: 0, b: 0, a: 0 }, alpha: 0 },
  ])('clears the initial scene with alpha $alpha', ({ clearValue, alpha }) => {
    const beginRenderPass = vi.fn(() => ({ end: vi.fn() }))
    const device = { createCommandEncoder: () => ({ beginRenderPass }) } as unknown as GPUDevice
    const sceneA = { createView: vi.fn() } as unknown as GPUTexture
    const sceneB = { createView: vi.fn() } as unknown as GPUTexture

    new PingPongComposer(device, { sceneA, sceneB }, clearValue)

    expect(beginRenderPass).toHaveBeenCalledWith({
      colorAttachments: [expect.objectContaining({ clearValue: { r: 0, g: 0, b: 0, a: alpha } })],
    })
  })
})
