import{R as t}from"./iframe-C1M3DCUp.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BvM30EjV.js";import{R as l}from"./zIndexSlice-Dh3qJ-Fy.js";import{C as x}from"./ComposedChart-CqYj5W7J.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DJNWCLkc.js";import{L as a}from"./Line-BRYh1pxk.js";import{X as c}from"./XAxis-W7UEM7nQ.js";import{T as g}from"./Tooltip-Xd0GqwQQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CXhOJQBw.js";import"./get-DkFe6FfX.js";import"./Label-Cw43wTuR.js";import"./Text-DP6bUmoK.js";import"./ZIndexLayer-DgXcg1Os.js";import"./index-DunHibtu.js";import"./index-DPzEfhsu.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CB7tIuhW.js";import"./redux-toolkit.esm-Gw4ZY02_.js";import"./axisSelectors-DciNnxXW.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-FUcYPZdL.js";import"./tags-1ets24TJ.js";import"./Layer-CeM8ROam.js";import"./types-CSjZeOj5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B09cDpLa.js";import"./index-CrD9Lev1.js";import"./index-DuahfwJu.js";import"./RechartsWrapper-Br3nbNVu.js";import"./index-BUHiDChN.js";import"./fillDefinitions-Dwu1s7bA.js";import"./CartesianChart-VpbZ_LA7.js";import"./chartDataContext-yA50ly0e.js";import"./CategoricalChart-DRY0Mivt.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-D_8upPt9.js";import"./Rectangle-MNhjiten.js";import"./useAnimationId-DdDyYYJA.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BJHqEmR9.js";import"./tooltipContext-CIngt0-D.js";import"./ErrorBarContext-WUrL8CCH.js";import"./activeStyles-Du5Wpy77.js";import"./SetGraphicalItem-C_8I7qwQ.js";import"./getZIndexFromUnknown-BikSmznC.js";import"./useEffectiveDataKey-CGESXvj9.js";import"./useIsDotOffScreen-D2Otvpf1.js";import"./Curve-Fofv6efD.js";import"./step-fUubwOZ-.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CSXDq_u7.js";import"./Dot-xQENrO1S.js";import"./Symbols-CjO4mD6q.js";import"./symbol-1N9ooxLi.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DhZg52aj.js";import"./Sector-DnMPFqn5.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
