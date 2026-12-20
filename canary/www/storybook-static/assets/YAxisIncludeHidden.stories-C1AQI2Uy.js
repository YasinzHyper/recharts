import{r as f,R as e}from"./iframe-DRcUkncd.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BvPih46Z.js";import{p as o}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-BShzCBqg.js";import{C as k}from"./ComposedChart-CtYUCsQy.js";import{X as K}from"./XAxis-CJdYvcfm.js";import{L as v}from"./Legend-CpOCFwr1.js";import{B as a}from"./Bar-CthXoSRB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BgmRCT6K.js";import"./get-DkFe6FfX.js";import"./Label-BOzhwo0D.js";import"./Text-itgR2C9b.js";import"./ZIndexLayer-oX6iMGGU.js";import"./index-CAOY46Ig.js";import"./index-B912a2xp.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CiisbbZ4.js";import"./redux-toolkit.esm-BMDNL3ca.js";import"./axisSelectors-CmBQXCS7.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BDoQmuoe.js";import"./tags-1ets24TJ.js";import"./Layer-ot8ZOjgD.js";import"./types-CZOyIKkP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Bw0Zpuc_.js";import"./index-BvHbQZxx.js";import"./index-Cr20FFfD.js";import"./RechartsWrapper-CR-RxEpf.js";import"./index-Bg-ogfdO.js";import"./fillDefinitions-CyvSKawG.js";import"./CartesianChart-CfuBxwSO.js";import"./chartDataContext-BClIB1cp.js";import"./CategoricalChart-DMJ2Kzdc.js";import"./Symbols-BYsGHQEm.js";import"./symbol-B6RD6gZw.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-nod0SvAu.js";import"./Rectangle-D1DNkS7b.js";import"./useAnimationId-CPyciU8w.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DkdKOV4f.js";import"./tooltipContext-Dr8-cUFs.js";import"./ErrorBarContext-70DxuyTY.js";import"./activeStyles-DsTcyyUA.js";import"./SetGraphicalItem-jbQErgHD.js";import"./getZIndexFromUnknown-Ca0b-g0P.js";import"./useEffectiveDataKey-sgghV0gd.js";const xe={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(o[0]),[n,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:o},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!n.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!n.includes("amt")}))))},args:A(d)},Ee=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
  render: () => {
    const allKeys = Object.keys(pageData[0]);
    const [activeKeys, setActiveKeys] = useState(allKeys);

    /*
     * Toggles displayed bars when clicking on a legend item
     */
    const handleLegendClick: ComponentProps<typeof Legend>['onClick'] = (e: any) => {
      const key: string = e.dataKey;
      setActiveKeys(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
    };
    return <>
        <h4>
          Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if
          \`includeHidden\`
        </h4>
        <ResponsiveContainer width="100%" height={500}>
          <ComposedChart data={pageData}>
            <XAxis dataKey="name" scale="band" />
            <YAxis includeHidden />
            <Legend onClick={handleLegendClick} />
            <Bar dataKey="pv" fill="blue" hide={!activeKeys.includes('pv')} />
            <Bar dataKey="amt" fill="green" hide={!activeKeys.includes('amt')} />
          </ComposedChart>
        </ResponsiveContainer>
      </>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Ee as __namedExportsOrder,xe as default};
