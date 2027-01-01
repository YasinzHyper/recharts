import{r as f,R as e}from"./iframe-BKpZV1b2.js";import{g as A}from"./utils-ePvtT4un.js";import{Y as d}from"./YAxisArgs-DZifQSAg.js";import{Y as l}from"./YAxis-BVz1zRyC.js";import{p as n}from"./Page-Cj8EiXz7.js";import{R as C}from"./zIndexSlice-CEXkvKfL.js";import{C as k}from"./ComposedChart-D4xfl0Zf.js";import{X as K}from"./XAxis-DTsglH2L.js";import{L as v}from"./Legend-WPlyrLUU.js";import{B as a}from"./Bar-DEHwbg59.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D8pZNPhK.js";import"./get-DkFe6FfX.js";import"./Label-BiCNcio4.js";import"./Text-D9Rz8TAz.js";import"./ZIndexLayer-vhZAA1wS.js";import"./index-CU7UYjo3.js";import"./index-BjrGUgUe.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-B0AxLgCL.js";import"./redux-toolkit.esm-BAVbD7-m.js";import"./zoomAnimationRegistry-DjGp22l4.js";import"./renderedTicksSlice-KcxotAMG.js";import"./index-CRj6LY-L.js";import"./index-9zLp1Hun.js";import"./axisSelectors-DOyrs0bx.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BVkhwB-M.js";import"./tags-1ets24TJ.js";import"./Layer-Oj2fQvjr.js";import"./types-DfBAG7G0.js";import"./getTicks-BFdZQeGx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CQfQd1iu.js";import"./index-CkQZKZGE.js";import"./fillDefinitions-CN5h_Y6h.js";import"./CartesianChart-ByD1tsWp.js";import"./chartDataContext-CDeXGhJe.js";import"./CategoricalChart-cq_UaSs9.js";import"./Symbols-Bg4K23Ko.js";import"./symbol-BU9hquM7.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C7MBDpNx.js";import"./Rectangle-ByKrLL5e.js";import"./useAnimationId-DwyaBTCO.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-YrnqdDbT.js";import"./tooltipContext-Dj8CcWQB.js";import"./ErrorBarContext-D4dYgIXP.js";import"./activeRowSelectors-CjGEdTLq.js";import"./activeStyles-e-1sdDrt.js";import"./SetGraphicalItem-DZNlVwqT.js";import"./getZIndexFromUnknown-DBZcJt_i.js";import"./useEffectiveDataKey-B5FmdtuO.js";import"./combineBarPosition-HUMmQ0us.js";const Le={component:l,argTypes:d,title:"Examples/cartesian/YAxis/WithIncludeHidden"},t={render:()=>{const c=Object.keys(n[0]),[o,g]=f.useState(c),y=h=>{const i=h.dataKey;g(r=>r.includes(i)?r.filter(u=>u!==i):[...r,i])};return e.createElement(e.Fragment,null,e.createElement("h4",null,"Click on the legend items to toggle their bars on and off, and notice how the YAxis domain stays the same, if `includeHidden`"),e.createElement(C,{width:"100%",height:500},e.createElement(k,{data:n},e.createElement(K,{dataKey:"name",scale:"band"}),e.createElement(l,{includeHidden:!0}),e.createElement(v,{onClick:y}),e.createElement(a,{dataKey:"pv",fill:"blue",hide:!o.includes("pv")}),e.createElement(a,{dataKey:"amt",fill:"green",hide:!o.includes("amt")}))))},args:A(d)},Re=["WithIncludeHidden"];var s,m,p;t.parameters={...t.parameters,docs:{...(s=t.parameters)==null?void 0:s.docs,source:{originalSource:`{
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
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as WithIncludeHidden,Re as __namedExportsOrder,Le as default};
